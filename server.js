'use strict';

require('dotenv').config();
const path = require('node:path');
const crypto = require('node:crypto');
const express = require('express');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const { Pool } = require('pg');
const { rateLimit } = require('express-rate-limit');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const JWT_SECRET = process.env.JWT_SECRET;
const COOKIE_NAME = 'pcl_session';
const SESSION_MS = 30 * 24 * 60 * 60 * 1000;

if (!JWT_SECRET || JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET must be set and contain at least 32 characters.');
}
if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is required. Set it in .env or Render Environment.');
}

app.set('trust proxy', process.env.RENDER ? 1 : false);
app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(express.json({ limit: '8mb' }));
app.use(cookieParser());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === 'false'
    ? false
    : (process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false),
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Слишком много попыток. Попробуйте позже.' }
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['video/mp4', 'video/webm', 'video/quicktime'];
    cb(allowed.includes(file.mimetype) ? null : new Error('Поддерживаются только MP4, WebM и MOV.'), allowed.includes(file.mimetype));
  }
});

function normalizePhone(value) {
  const digits = String(value || '').replace(/\D+/g, '');
  if (digits.length === 9) return '+992' + digits;
  if (digits.length === 12 && digits.startsWith('992')) return '+' + digits;
  if (digits.startsWith('0') && digits.length === 10) return '+992' + digits.slice(1);
  return '+' + digits;
}

function publicUser(row) {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    displayName: row.display_name,
    phone: row.phone,
    role: row.role,
    createdAt: Number(row.created_at)
  };
}

function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MS
  };
}

function createSession(res, user) {
  const token = jwt.sign({ sub: user.id }, JWT_SECRET, { expiresIn: '30d' });
  res.cookie(COOKIE_NAME, token, cookieOptions());
}

async function requireAuth(req, res, next) {
  try {
    const token = req.cookies[COOKIE_NAME];
    if (!token) return res.status(401).json({ error: 'Требуется вход в аккаунт.' });
    const payload = jwt.verify(token, JWT_SECRET);
    const result = await pool.query('SELECT * FROM app_users WHERE id = $1', [payload.sub]);
    if (!result.rowCount) return res.status(401).json({ error: 'Сессия завершена. Войдите снова.' });
    req.user = result.rows[0];
    next();
  } catch (_error) {
    return res.status(401).json({ error: 'Сессия завершена. Войдите снова.' });
  }
}

function requireAdmin(req, res, next) {
  if (!['admin', 'superadmin'].includes(req.user.role)) {
    return res.status(403).json({ error: 'Недостаточно прав.' });
  }
  next();
}

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS app_users (
      id TEXT PRIMARY KEY,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL DEFAULT '',
      display_name TEXT NOT NULL,
      phone TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user','admin','superadmin')),
      created_at BIGINT NOT NULL,
      cart JSONB NOT NULL DEFAULT '[]'::jsonb
    );
    ALTER TABLE app_users ADD COLUMN IF NOT EXISTS cart JSONB NOT NULL DEFAULT '[]'::jsonb;
    CREATE TABLE IF NOT EXISTS app_records (
      collection TEXT NOT NULL,
      id TEXT NOT NULL,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (collection, id)
    );
    CREATE INDEX IF NOT EXISTS app_records_collection_idx ON app_records(collection);
    CREATE TABLE IF NOT EXISTS app_media (
      id TEXT PRIMARY KEY,
      buyer_id TEXT NOT NULL,
      admin_id TEXT NOT NULL,
      owner_id TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      file_data BYTEA NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  const admins = [
    {
      id: 'admin_amirjan', phone: process.env.ADMIN_PHONE, password: process.env.ADMIN_PASSWORD,
      firstName: process.env.ADMIN_NAME || 'Amirjan', role: 'superadmin'
    },
    {
      id: 'admin_khurshed', phone: process.env.ADMIN_2_PHONE, password: process.env.ADMIN_2_PASSWORD,
      firstName: process.env.ADMIN_2_NAME || 'Хуршед', role: 'admin'
    }
  ].filter((a) => a.phone && a.password);

  if (!admins.length) {
    console.warn('No admin account configured. Set ADMIN_PHONE and ADMIN_PASSWORD to enable publishing and administration.');
  }

  for (const admin of admins) {
    const phone = normalizePhone(admin.phone);
    if (admin.password.length < 8) throw new Error(`Admin password for ${phone} must contain at least 8 characters.`);
    const passwordHash = await bcrypt.hash(admin.password, 12);
    await pool.query(`
      INSERT INTO app_users (id, first_name, last_name, display_name, phone, password_hash, role, created_at)
      VALUES ($1,$2,'',$2,$3,$4,$5,$6)
      ON CONFLICT (id) DO UPDATE SET
        first_name = EXCLUDED.first_name,
        display_name = EXCLUDED.display_name,
        phone = EXCLUDED.phone,
        password_hash = EXCLUDED.password_hash,
        role = EXCLUDED.role
    `, [admin.id, admin.firstName, phone, passwordHash, admin.role, Date.now()]);
  }
}

async function rowsFor(collection, where = '', values = []) {
  const sort = collection === 'messages' ? "COALESCE(NULLIF(data->>'createdAt', '')::bigint, 0) ASC" : 'updated_at DESC';
  const result = await pool.query(
    `SELECT id, data FROM app_records WHERE collection = $1 ${where} ORDER BY ${sort}`,
    [collection, ...values]
  );
  return result.rows.map((row) => ({ ...row.data, id: row.id }));
}

async function getAppData(user) {
  const admin = ['admin', 'superadmin'].includes(user.role);
  const [products, orders, messages, notifications, settingRows] = await Promise.all([
    rowsFor('products'),
    admin ? rowsFor('orders') : rowsFor('orders', "AND data->>'buyerId' = $2", [user.id]),
    admin ? rowsFor('messages') : rowsFor('messages', "AND data->>'buyerId' = $2", [user.id]),
    admin
      ? rowsFor('notifications')
      : rowsFor('notifications', "AND (data->>'userId' IS NULL OR data->>'userId' = $2)", [user.id]),
    rowsFor('settings', 'AND id = $2', ['main'])
  ]);
  return {
    products,
    orders,
    messages,
    notifications,
    cart: Array.isArray(user.cart) ? user.cart : [],
    settings: settingRows[0] || null
  };
}

async function getAdminById(id) {
  const result = await pool.query(
    "SELECT id, first_name, display_name, phone, role FROM app_users WHERE id = $1 AND role IN ('admin','superadmin')",
    [id]
  );
  return result.rows[0] || null;
}

async function saveRecord(collection, id, data) {
  await pool.query(`
    INSERT INTO app_records (collection, id, data, updated_at)
    VALUES ($1, $2, $3::jsonb, NOW())
    ON CONFLICT (collection, id) DO UPDATE
    SET data = EXCLUDED.data, updated_at = NOW()
  `, [collection, id, JSON.stringify(data)]);
}

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true });
  } catch (_error) {
    res.status(503).json({ ok: false });
  }
});

app.get('/api/public-config', async (_req, res, next) => {
  try {
    const result = await pool.query(
      "SELECT id, first_name, display_name, phone, role FROM app_users WHERE role IN ('admin','superadmin') ORDER BY CASE role WHEN 'superadmin' THEN 0 ELSE 1 END, created_at ASC"
    );
    res.json({ admins: result.rows.map((row) => ({
      id: row.id, firstName: row.first_name, displayName: row.display_name, phone: row.phone, role: row.role
    })) });
  } catch (error) { next(error); }
});

app.post('/api/auth/register', authLimiter, async (req, res, next) => {
  try {
    const firstName = String(req.body.firstName || '').trim().slice(0, 60);
    const lastName = String(req.body.lastName || '').trim().slice(0, 60);
    const phone = normalizePhone(req.body.phone);
    const password = String(req.body.password || '');
    if (!firstName || !lastName || !/^\+\d{10,15}$/.test(phone)) {
      return res.status(400).json({ error: 'Проверьте имя, фамилию и номер телефона.' });
    }
    if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
      return res.status(400).json({ error: 'Пароль должен содержать от 8 до 72 байт.' });
    }
    const passwordHash = await bcrypt.hash(password, 12);
    const user = {
      id: `u_${crypto.randomUUID()}`,
      firstName,
      lastName,
      displayName: `${firstName} ${lastName}`.trim(),
      phone,
      role: 'user',
      createdAt: Date.now()
    };
    const result = await pool.query(`
      INSERT INTO app_users (id, first_name, last_name, display_name, phone, password_hash, role, created_at)
      VALUES ($1,$2,$3,$4,$5,$6,'user',$7) RETURNING *
    `, [user.id, firstName, lastName, user.displayName, phone, passwordHash, user.createdAt]);
    createSession(res, result.rows[0]);
    res.status(201).json({ user: publicUser(result.rows[0]) });
  } catch (error) {
    if (error.code === '23505') return res.status(409).json({ error: 'Этот номер телефона уже зарегистрирован.' });
    next(error);
  }
});

app.post('/api/auth/login', authLimiter, async (req, res, next) => {
  try {
    const phone = normalizePhone(req.body.phone);
    const password = String(req.body.password || '');
    const result = await pool.query('SELECT * FROM app_users WHERE phone = $1', [phone]);
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Неверный номер телефона или пароль.' });
    }
    createSession(res, user);
    res.json({ user: publicUser(user) });
  } catch (error) { next(error); }
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: publicUser(req.user) });
});

app.post('/api/auth/logout', (_req, res) => {
  res.clearCookie(COOKIE_NAME, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/' });
  res.json({ ok: true });
});

app.put('/api/cart', requireAuth, async (req, res, next) => {
  try {
    const requestedItems = Array.isArray(req.body.items) ? req.body.items : [];
    if (requestedItems.length > 60) return res.status(400).json({ error: 'Слишком много товаров в корзине.' });
    const cart = [];
    for (const requested of requestedItems) {
      const productId = String(requested.id || '');
      const qty = Math.max(1, Math.min(50, Math.floor(Number(requested.qty) || 1)));
      const product = await pool.query('SELECT data FROM app_records WHERE collection = $1 AND id = $2', ['products', productId]);
      if (!product.rowCount) continue;
      const saved = product.rows[0].data;
      cart.push({
        id: productId,
        title: String(saved.title || ''),
        price: Number(saved.price) || 0,
        image: String(saved.image || ''),
        qty
      });
    }
    await pool.query('UPDATE app_users SET cart = $1::jsonb WHERE id = $2', [JSON.stringify(cart), req.user.id]);
    res.json({ cart });
  } catch (error) { next(error); }
});

app.get('/api/bootstrap', requireAuth, async (req, res, next) => {
  try { res.json(await getAppData(req.user)); } catch (error) { next(error); }
});
app.get('/api/sync', requireAuth, async (req, res, next) => {
  try { res.json(await getAppData(req.user)); } catch (error) { next(error); }
});

app.put('/api/data/:collection/:id', requireAuth, async (req, res, next) => {
  try {
    const { collection, id } = req.params;
    const data = req.body;
    const admin = ['admin', 'superadmin'].includes(req.user.role);
    if (!['products', 'orders', 'messages', 'notifications', 'settings'].includes(collection)) {
      return res.status(404).json({ error: 'Неизвестный раздел.' });
    }
    if (!data || typeof data !== 'object' || Array.isArray(data) || data.id !== id) {
      return res.status(400).json({ error: 'Некорректные данные.' });
    }

    if (collection === 'products' && !admin) return res.status(403).json({ error: 'Публиковать товары могут только администраторы.' });
    if (collection === 'settings' && (!admin || id !== 'main')) return res.status(403).json({ error: 'Нет доступа к настройкам.' });

    if (collection === 'orders') {
      const old = await pool.query('SELECT data FROM app_records WHERE collection = $1 AND id = $2', ['orders', id]);
      if (!admin && (data.buyerId !== req.user.id || (old.rowCount && old.rows[0].data.buyerId !== req.user.id))) {
        return res.status(403).json({ error: 'Нельзя изменять чужой заказ.' });
      }
      if (!old.rowCount && !admin) {
        if (!/^ORD-[A-Z0-9-]{3,60}$/.test(id)) return res.status(400).json({ error: 'Номер заказа имеет неверный формат.' });
        if (data.status !== 'pending' || !Array.isArray(data.items) || data.items.length === 0 || data.items.length > 40) {
          return res.status(400).json({ error: 'Некорректный новый заказ.' });
        }
        const trustedItems = [];
        let trustedTotal = 0;
        for (const requested of data.items) {
          const productId = String(requested.id || '');
          const qty = Math.max(1, Math.min(100, Math.floor(Number(requested.qty) || 1)));
          const product = await pool.query('SELECT data FROM app_records WHERE collection = $1 AND id = $2', ['products', productId]);
          if (!product.rowCount) return res.status(400).json({ error: 'В заказе есть товар, которого больше нет в каталоге.' });
          const saved = product.rows[0].data;
          const price = Number(saved.price);
          if (!Number.isFinite(price) || price <= 0) return res.status(400).json({ error: 'Некорректная цена товара.' });
          trustedItems.push({ id: productId, title: String(saved.title || ''), price, image: String(saved.image || ''), qty });
          trustedTotal += price * qty;
        }
        data.items = trustedItems;
        data.total = trustedTotal;
        data.buyerId = req.user.id;
        data.buyerName = req.user.display_name;
        data.buyerPhone = req.user.phone;
        data.pickupCode = '';
      }
      if (old.rowCount && !admin) return res.status(403).json({ error: 'Изменять заказ может администратор.' });
      if (old.rowCount && old.rows[0].data.buyerId !== data.buyerId) return res.status(400).json({ error: 'Нельзя менять владельца заказа.' });
    }

    if (collection === 'messages') {
      if (admin) {
        if (data.senderId !== req.user.id || data.adminId !== req.user.id) return res.status(403).json({ error: 'Неверный отправитель сообщения.' });
        const buyer = await pool.query("SELECT id FROM app_users WHERE id = $1 AND role = 'user'", [data.buyerId]);
        if (!buyer.rowCount) return res.status(400).json({ error: 'Покупатель не найден.' });
      } else {
        if (data.senderId !== req.user.id || data.buyerId !== req.user.id) return res.status(403).json({ error: 'Нельзя отправлять сообщения от другого пользователя.' });
        const assignedAdmin = await getAdminById(data.adminId);
        if (!assignedAdmin) return res.status(400).json({ error: 'Выбранный администратор не найден.' });
      }
      if (!data.text && !data.image && !data.videoUrl) return res.status(400).json({ error: 'Пустое сообщение.' });
      if (data.image && (typeof data.image !== 'string' || data.image.length > 2200000 || !/^data:image\/(jpeg|png|webp);base64,/.test(data.image))) {
        return res.status(400).json({ error: 'Фото должно быть JPG, PNG или WebP и не слишком большим.' });
      }
      if (data.videoUrl && !/^\/api\/media\/[a-f0-9-]{36}$/.test(String(data.videoUrl))) {
        return res.status(400).json({ error: 'Видео не загружено на сервер.' });
      }
    }

    if (collection === 'notifications') {
      const old = await pool.query('SELECT data FROM app_records WHERE collection = $1 AND id = $2', ['notifications', id]);
      if (!admin && data.userId !== req.user.id) return res.status(403).json({ error: 'Это уведомление принадлежит другому пользователю.' });
      if (old.rowCount && !admin) {
        const oldData = old.rows[0].data;
        if (oldData.userId !== req.user.id || Object.keys(data).some((key) => key !== 'read' && JSON.stringify(data[key]) !== JSON.stringify(oldData[key]))) {
          return res.status(403).json({ error: 'Можно менять только статус прочтения.' });
        }
      }
    }

    if (collection === 'products') {
      const title = String(data.title || '').trim();
      const price = Number(data.price);
      if (!title || !Number.isFinite(price) || price <= 0) return res.status(400).json({ error: 'Укажите название и корректную цену.' });
    }

    await saveRecord(collection, id, data);
    res.json({ ok: true });
  } catch (error) { next(error); }
});

app.delete('/api/data/:collection/:id', requireAuth, async (req, res, next) => {
  try {
    const { collection, id } = req.params;
    if (collection === 'products') {
      if (!['admin', 'superadmin'].includes(req.user.role)) return res.status(403).json({ error: 'Недостаточно прав.' });
    } else if (collection === 'notifications') {
      const current = await pool.query('SELECT data FROM app_records WHERE collection = $1 AND id = $2', ['notifications', id]);
      if (!current.rowCount || (!['admin', 'superadmin'].includes(req.user.role) && current.rows[0].data.userId !== req.user.id)) {
        return res.status(403).json({ error: 'Недостаточно прав.' });
      }
    } else {
      return res.status(403).json({ error: 'Удаление запрещено.' });
    }
    await pool.query('DELETE FROM app_records WHERE collection = $1 AND id = $2', [collection, id]);
    res.json({ ok: true });
  } catch (error) { next(error); }
});

app.post('/api/media', requireAuth, upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Файл не получен.' });
    const buyerId = String(req.body.buyerId || '');
    const adminId = String(req.body.adminId || '');
    const admin = ['admin', 'superadmin'].includes(req.user.role);
    const assignedAdmin = await getAdminById(adminId);
    if (!assignedAdmin) return res.status(400).json({ error: 'Администратор не найден.' });
    if (admin) {
      if (adminId !== req.user.id || !buyerId) return res.status(403).json({ error: 'Нет доступа к этому диалогу.' });
    } else if (buyerId !== req.user.id) {
      return res.status(403).json({ error: 'Нет доступа к этому диалогу.' });
    }
    const id = crypto.randomUUID();
    await pool.query(
      'INSERT INTO app_media (id, buyer_id, admin_id, owner_id, mime_type, file_data) VALUES ($1,$2,$3,$4,$5,$6)',
      [id, buyerId, adminId, req.user.id, req.file.mimetype, req.file.buffer]
    );
    res.status(201).json({ id, url: `/api/media/${id}` });
  } catch (error) { next(error); }
});

app.get('/api/media/:id', requireAuth, async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM app_media WHERE id = $1', [req.params.id]);
    if (!result.rowCount) return res.sendStatus(404);
    const file = result.rows[0];
    const admin = ['admin', 'superadmin'].includes(req.user.role);
    if (!admin && req.user.id !== file.buyer_id) return res.sendStatus(403);
    if (admin && req.user.id !== file.admin_id) return res.sendStatus(403);
    res.setHeader('Content-Type', file.mime_type);
    res.setHeader('Cache-Control', 'private, max-age=3600');
    res.send(file.file_data);
  } catch (error) { next(error); }
});

app.use(express.static(path.join(__dirname, 'public'), { maxAge: 0 }));

app.use((error, _req, res, _next) => {
  if (error instanceof multer.MulterError) return res.status(400).json({ error: 'Файл слишком большой (лимит 20 МБ).' });
  if (error.message && error.message.includes('Поддерживаются только')) return res.status(400).json({ error: error.message });
  console.error(error);
  res.status(500).json({ error: 'Ошибка сервера. Попробуйте ещё раз.' });
});

initDb()
  .then(() => {
    app.listen(PORT, '0.0.0.0', () => console.log(`PC & LAPTOP listening on port ${PORT}`));
  })
  .catch((error) => {
    console.error('Database initialization failed:', error);
    process.exit(1);
  });
