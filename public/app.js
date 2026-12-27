/* ==================== INDEXEDDB FOR CHAT VIDEOS ==================== */
    const IDB_NAME = 'pcl_media_db';
    const IDB_STORE = 'videos';
    function openVideoDb() {
      return new Promise((resolve) => {
        if (!window.indexedDB) return resolve(null);
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => { req.result.createObjectStore(IDB_STORE); };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      });
    }
    async function saveVideoBlob(id, blob) {
      const db = await openVideoDb();
      if (!db) return;
      return new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(blob, id);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    }
    async function loadVideoUrl(id) {
      const db = await openVideoDb();
      if (!db) return null;
      return new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(id);
        req.onsuccess = () => resolve(req.result ? URL.createObjectURL(req.result) : null);
        req.onerror = () => resolve(null);
      });
    }

    /* ==================== TRANSLATIONS (RU & TJK, ZERO EMOJIS) ==================== */
    const I18N = {
      ru: {
        subtitle: 'СЕРВИС • ПРОДАЖА • АКСЕССУАРЫ',
        loading1: 'Сборка ключа и шестерёнки...',
        loading2: 'Сборка ноутбука и микросхем...',
        loading3: 'Финальная синхронизация PC & LAPTOP...',
        skip: 'Пропустить',
        register: 'Регистрация',
        login: 'Вход',
        fname: 'Имя',
        lname: 'Фамилия',
        phone: 'Номер телефона',
        password: 'Пароль',
        password2: 'Повторный пароль',
        btnRegister: 'Зарегистрироваться',
        btnLogin: 'Войти',
        welcomeTitle: 'Добро пожаловать',
        welcomeSub: 'Ваш надёжный магазин и сервис ПК и ноутбуков в районе Хамадони.',
        goStore: 'Перейти в магазин',
        errPwMatch: 'Пароли не совпадают.',
        errPwLen: 'Пароль должен быть не менее 8 символов.',
        errPhoneExists: 'Этот номер телефона уже зарегистрирован.',
        errReservedPhone: 'Этот номер зарезервирован администратором.',
        errBadLogin: 'Неверный номер телефона или пароль.',
        roleSuperAdmin: 'Главный админ',
        roleAdmin: 'Админ',
        roleUser: 'Покупатель',
        navCatalog: 'Объявления',
        navCart: 'Корзина',
        navOrders: 'Заказы',
        navChat: 'Чат',
        navAI: 'ИИ-мастер',
        navAdmin: 'Админ',
        searchPlaceholder: 'Поиск товаров, моделей, запчастей...',
        allCats: 'Все объявления',
        cat_motherboards: 'Материнские платы',
        cat_cpus: 'Процессоры',
        cat_psus: 'Блок питания',
        cat_ssd: 'SSD',
        cat_hdd: 'Жесткий диск',
        cat_ram: 'Оперативки',
        cat_laptops: 'Ноутбуки',
        cat_cartridges: 'Картриджи',
        cat_accessories: 'Другие аксессуары',
        condNew: 'Новый',
        condUsed: 'Б/У',
        currency: 'смн',
        addToCart: 'В корзину',
        addedToCart: 'Товар добавлен в корзину',
        details: 'Подробнее',
        askAdmin: 'Вопрос админу',
        deleteItem: 'Удалить',
        editItem: 'Редактировать',
        save: 'Сохранить',
        cancel: 'Отмена',
        close: 'Закрыть',
        aiOverviewTitle: 'Информация от ИИ',
        aiLoading: 'ИИ анализирует товар...',
        emptyCatalog: 'Товары в этой категории не найдены.',
        cartEmpty: 'Ваша корзина пуста.',
        goCatalog: 'К объявлениям',
        checkoutTitle: 'Оформление заказа',
        district: 'Район доставки',
        districtVal: 'Хамадони',
        street: 'Улица',
        streetPh: 'Например: ул. Рудаки',
        house: 'Номер дома',
        housePh: 'Например: дом 14, кв 2',
        note: 'Ориентир / комментарий (необязательно)',
        payMethod: 'Способ оплаты',
        payCash: 'При получении',
        payCard: 'Картой Душанбе Сити',
        copyNum: 'Копировать номер',
        copied: 'Номер скопирован',
        uploadReceipt: 'Загрузить чек / скриншот оплаты',
        receiptHint: 'Нажмите, чтобы прикрепить скриншот чека',
        receiptReq: 'Пожалуйста, загрузите скриншот чека оплаты Душанбе Сити.',
        addrReq: 'Укажите улицу и номер дома.',
        total: 'Итого',
        buyBtn: 'Купить',
        orderPlaced: 'Заказ успешно оформлен и отправлен админам!',
        ordersEmpty: 'У вас пока нет заказов.',
        statusPending: 'Ожидает подтверждения админа',
        statusAccepted: 'Заказ принят',
        statusDelivered: 'Доставлено (заказ получен)',
        pickupCode: 'Код получения',
        acceptOrder: 'Принять заказ',
        markDelivered: 'Доставлено',
        orderAcceptedToast: 'Заказ принят! Код для получения:',
        orderDeliveredToast: 'Заказ отмечен как доставленный. Корзина очищена.',
        chatWithAdmin: 'Выберите администратора',
        buyerDialogs: 'Диалоги с покупателями',
        msgPlaceholder: 'Напишите сообщение...',
        send: 'Отправить',
        photo: 'Фото',
        video: 'Видео',
        noMessages: 'Сообщений пока нет. Напишите первым!',
        aiGreeting: 'Здравствуйте! Я ИИ-мастер PC & LAPTOP. Опишите поломку или прикрепите фото — помогу с диагностикой, ремонтом и подберу подходящие товары из нашего магазина.',
        aiPlaceholder: 'Спросите про ремонт, запчасти или прикрепите фото...',
        aiChip1: 'Ноутбук не включается',
        aiChip2: 'Нужен быстрый SSD',
        aiChip3: 'Подобрать ОЗУ',
        aiChip4: 'Проблема с картриджем',
        adminPublish: 'Публикация',
        adminProducts: 'Товары',
        adminOrders: 'Доставка',
        adminSettings: 'Настройки сайта',
        adminAI: 'Настройки ИИ',
        uploadPhoto: 'Загрузить фото товара',
        titlePh: 'Название (или оставит ИИ)',
        priceLbl: 'Цена (смн)',
        condLbl: 'Состояние',
        stockLbl: 'Количество',
        catAuto: 'Авто (определит ИИ)',
        descLbl: 'Описание товара',
        aiFillBtn: 'ИИ заполнит по фото',
        publishBtn: 'Опубликовать',
        publishedToast: 'Товар успешно опубликован!',
        needPhoto: 'Сначала загрузите фото товара.',
        needPrice: 'Укажите корректную цену.',
        confirmDeleteTitle: 'Удалить товар?',
        confirmDeleteMsg: 'Это действие нельзя отменить. Товар исчезнет из каталога.',
        siteCardLbl: 'Номер карты / кошелька Душанбе Сити',
        siteTitleLbl: 'Название магазина',
        siteSubLbl: 'Подзаголовок',
        siteLogoLbl: 'Свой логотип (PNG/JPEG, необязательно)',
        snowDefaultLbl: 'Снег включён по умолчанию',
        settingsSaved: 'Настройки сайта сохранены!',
        aiProviderLbl: 'Провайдер ИИ',
        aiProvAuto: 'Авто-определение (по ключу)',
        aiProvGemini: 'Google Gemini API (AIza...)',
        aiProvOpenAI: 'OpenAI API (sk-...)',
        aiKeyLbl: 'API ключ (Gemini или OpenAI)',
        aiKeyHint: 'Gemini ключ: aistudio.google.com | OpenAI ключ: platform.openai.com',
        aiVerifyBtn: 'Проверить ключ',
        aiVerifyModelBtn: 'Проверить модель',
        aiVerifying: 'Проверка ключа и загрузка моделей...',
        aiVerifiedOk: 'Ключ проверен и работает',
        aiVerifyErr: 'Ошибка проверки ключа',
        aiNotChecked: 'Ключ ещё не проверен',
        aiCustomModelLbl: 'Свой ID модели (необязательно)',
        aiTempLbl: 'Точность / Температура',
        aiTestInputPh: 'Напишите тестовый вопрос для ИИ...',
        aiDetectBtn: 'Определить товар с ИИ',
        aiAutoDetectLbl: 'Автоматически запускать ИИ при загрузке фото',
        aiDetectSummary: 'Результат распознавания ИИ',
        aiApplyAll: 'Применить всё',
        aiConfidence: 'Точность определения',
        aiOfflineBadge: 'Офлайн-определение (без живого ключа)',
        aiModelLbl: 'Модель ИИ',
        aiPromptLbl: 'Системный промпт ИИ-мастера',
        aiEnabledLbl: 'Включить ИИ на сайте',
        aiSaveAll: 'Сохранить настройки ИИ для всех',
        aiTestBtn: 'Тест ответа ИИ',
        aiSavedToast: 'Настройки ИИ сохранены для всех пользователей!',
        notifications: 'Уведомления',
        noNotifs: 'Новых уведомлений нет.',
        darkTheme: 'Тёмная тема',
        snowToggle: 'Новогодний снег',
        logout: 'Выйти',
        filterAll: 'Все',
        filterPending: 'Новые',
        filterAccepted: 'Принятые',
        filterDelivered: 'Доставленные',
        receiptLabel: 'Чек оплаты',
        orderCardTitle: 'Заказ',
        videoAttached: 'Видео прикреплено',
        videoLarge: 'Видео слишком большое (макс. 20 МБ).'
      },
      tjk: {
        subtitle: 'ХИЗМАТРАСОНӢ • ФУРӮШ • ЛАВОЗИМОТ',
        loading1: 'Сохтани калид ва чархак...',
        loading2: 'Сохтани ноутбук ва микросхемаҳо...',
        loading3: 'Омодасозии ниҳоии PC & LAPTOP...',
        skip: 'Гузаштан',
        register: 'Сабти ном',
        login: 'Даромад',
        fname: 'Ном',
        lname: 'Насаб',
        phone: 'Рақами телефон',
        password: 'Рамз',
        password2: 'Такрори рамз',
        btnRegister: 'Сабти ном кардан',
        btnLogin: 'Даромадан',
        welcomeTitle: 'Хуш омадед',
        welcomeSub: 'Мағоза ва хизматрасонии боэътимоди компютер ва ноутбукҳо дар ноҳияи Ҳамадонӣ.',
        goStore: 'Гузаштан ба мағоза',
        errPwMatch: 'Рамзҳо якхела нестанд.',
        errPwLen: 'Рамз бояд на камтар аз 8 аломат бошад.',
        errPhoneExists: 'Ин рақами телефон аллакай сабт шудааст.',
        errReservedPhone: 'Ин рақам барои админ банд аст.',
        errBadLogin: 'Рақами телефон ё рамз нодуруст аст.',
        roleSuperAdmin: 'Админи асосӣ',
        roleAdmin: 'Админ',
        roleUser: 'Харидор',
        navCatalog: 'Эълонҳо',
        navCart: 'Сабад',
        navOrders: 'Фармоишҳо',
        navChat: 'Чат',
        navAI: 'Ёрдамчии СИ',
        navAdmin: 'Админ',
        searchPlaceholder: 'Ҷустуҷӯи маҳсулот ва қисмҳо...',
        allCats: 'Ҳамаи эълонҳо',
        cat_motherboards: 'Платаҳои модарӣ',
        cat_cpus: 'Протсессорҳо',
        cat_psus: 'Блокҳои таъминот',
        cat_ssd: 'SSD',
        cat_hdd: 'Диски сахт',
        cat_ram: 'Хотираи фаврӣ',
        cat_laptops: 'Ноутбукҳо',
        cat_cartridges: 'Картриҷҳо',
        cat_accessories: 'Дигар лавозимот',
        condNew: 'Нав',
        condUsed: 'Истифодашуда',
        currency: 'смн',
        addToCart: 'Ба сабад',
        addedToCart: 'Маҳсулот ба сабад илова шуд',
        details: 'Муфассал',
        askAdmin: 'Савол ба админ',
        deleteItem: 'Нест кардан',
        editItem: 'Таҳрир',
        save: 'Сабт кардан',
        cancel: 'Бекор кардан',
        close: 'Пӯшидан',
        aiOverviewTitle: 'Маълумот аз СИ',
        aiLoading: 'СИ маҳсулотро таҳлил мекунад...',
        emptyCatalog: 'Дар ин бахш маҳсулот ёфт нашуд.',
        cartEmpty: 'Сабади шумо холӣ аст.',
        goCatalog: 'Ба эълонҳо',
        checkoutTitle: 'Бақайдгирии фармоиш',
        district: 'Ноҳияи расонидан',
        districtVal: 'Ҳамадонӣ',
        street: 'Кӯча',
        streetPh: 'Масалан: кӯчаи Рӯдакӣ',
        house: 'Рақами хона',
        housePh: 'Масалан: хонаи 14, ҳуҷраи 2',
        note: 'Нишона / эзоҳ (ихтиёрӣ)',
        payMethod: 'Усули пардохт',
        payCash: 'Ҳангоми гирифтан',
        payCard: 'Бо корти Душанбе Сити',
        copyNum: 'Нусхабардорӣ',
        copied: 'Рақам нусха шуд',
        uploadReceipt: 'Боркунии расид / скриншоти пардохт',
        receiptHint: 'Барои интихоби расид пахш кунед',
        receiptReq: 'Лутфан, скриншоти расиди Душанбе Ситиро бор кунед.',
        addrReq: 'Лутфан, кӯча ва рақами хонаро нависед.',
        total: 'Ҳамагӣ',
        buyBtn: 'Харидан',
        orderPlaced: 'Фармоиш қабул ва ба админҳо фиристода шуд!',
        ordersEmpty: 'Шумо ҳоло фармоиш надоред.',
        statusPending: 'Дар интизори тасдиқи админ',
        statusAccepted: 'Фармоиш қабул шуд',
        statusDelivered: 'Расонида шуд',
        pickupCode: 'Рамзи гирифтан',
        acceptOrder: 'Қабул кардан',
        markDelivered: 'Расонида шуд',
        orderAcceptedToast: 'Фармоиш қабул шуд! Рамзи гирифтан:',
        orderDeliveredToast: 'Фармоиш расонида шуд. Сабад тоза гардид.',
        chatWithAdmin: 'Админро интихоб кунед',
        buyerDialogs: 'Чатҳо бо харидорон',
        msgPlaceholder: 'Паём нависед...',
        send: 'Фиристодан',
        photo: 'Расм',
        video: 'Видео',
        noMessages: 'Ҳоло паём нест. Аввалин шуда нависед!',
        aiGreeting: 'Салом! Ман ёрдамчии СИ-и PC & LAPTOP ҳастам. Мушкилии компютерро нависед ё расм фиристед — дар таъмир ва интихоби қисмҳо кӯмак мекунам.',
        aiPlaceholder: 'Дар бораи таъмир ё қисмҳо пурсед...',
        aiChip1: 'Ноутбук фаъол намешавад',
        aiChip2: 'SSD-и тез лозим',
        aiChip3: 'Интихоби ОЗУ',
        aiChip4: 'Мушкилии картриҷ',
        adminPublish: 'Нашр кардан',
        adminProducts: 'Маҳсулотҳо',
        adminOrders: 'Фармоишҳо',
        adminSettings: 'Танзимоти сомона',
        adminAI: 'Танзимоти СИ',
        uploadPhoto: 'Боркунии расми маҳсулот',
        titlePh: 'Ном (ё СИ менависад)',
        priceLbl: 'Нарх (смн)',
        condLbl: 'Ҳолат',
        stockLbl: 'Миқдор',
        catAuto: 'Авто (СИ муайян мекунад)',
        descLbl: 'Тавсифи маҳсулот',
        aiFillBtn: 'СИ аз рӯи расм менависад',
        publishBtn: 'Нашр кардан',
        publishedToast: 'Маҳсулот бо муваффақият нашр шуд!',
        needPhoto: 'Аввал расми маҳсулотро бор кунед.',
        needPrice: 'Нархи дурустро ворид кунед.',
        confirmDeleteTitle: 'Маҳсулотро нест мекунед?',
        confirmDeleteMsg: 'Ин амалро баргардонидан мумкин нест.',
        siteCardLbl: 'Рақами корти Душанбе Сити',
        siteTitleLbl: 'Номи мағоза',
        siteSubLbl: 'Зерсарлавҳа',
        siteLogoLbl: 'Логотипи худ (PNG/JPEG, ихтиёрӣ)',
        snowDefaultLbl: 'Барфи солинавӣ пешфарз фаъол',
        settingsSaved: 'Танзимоти сомона сабт шуданд!',
        aiProviderLbl: 'Провайдери СИ',
        aiProvAuto: 'Муайянкунии автоматӣ (аз рӯи калид)',
        aiProvGemini: 'Google Gemini API (AIza...)',
        aiProvOpenAI: 'OpenAI API (sk-...)',
        aiKeyLbl: 'Калиди API (Gemini ё OpenAI)',
        aiKeyHint: 'Калиди Gemini: aistudio.google.com | OpenAI: platform.openai.com',
        aiVerifyBtn: 'Санҷидани калид',
        aiVerifyModelBtn: 'Санҷидани модел',
        aiVerifying: 'Санҷиши калид ва боркунии моделҳо...',
        aiVerifiedOk: 'Калид санҷида шуд ва кор мекунад',
        aiVerifyErr: 'Хатогӣ ҳангоми санҷиши калид',
        aiNotChecked: 'Калид ҳоло санҷида нашудааст',
        aiCustomModelLbl: 'ID-и модели худ (ихтиёрӣ)',
        aiTempLbl: 'Дақиқӣ / Ҳарорат',
        aiTestInputPh: 'Саволи санҷишӣ барои СИ нависед...',
        aiDetectBtn: 'Муайян кардани маҳсулот бо СИ',
        aiAutoDetectLbl: 'Ҳангоми боркунии расм СИ худкор фаъол шавад',
        aiDetectSummary: 'Натиҷаи таҳлили СИ',
        aiApplyAll: 'Татбиқи ҳама',
        aiConfidence: 'Дақиқии муайянкунӣ',
        aiOfflineBadge: 'Таҳлили офлайн (бе калиди фаъол)',
        aiModelLbl: 'Модели СИ',
        aiPromptLbl: 'Промпти системавии СИ',
        aiEnabledLbl: 'Фаъол кардани СИ дар сомона',
        aiSaveAll: 'Сабти танзимоти СИ барои ҳама',
        aiTestBtn: 'Санҷиши ҷавоби СИ',
        aiSavedToast: 'Танзимоти СИ барои ҳамаи корбарон сабт шуд!',
        notifications: 'Огоҳиномаҳо',
        noNotifs: 'Огоҳиномаи нав нест.',
        darkTheme: 'Реҷаи торик',
        snowToggle: 'Барфи солинавӣ',
        logout: 'Баромад',
        filterAll: 'Ҳама',
        filterPending: 'Нав',
        filterAccepted: 'Қабулшуда',
        filterDelivered: 'Расонидашуда',
        receiptLabel: 'Расиди пардохт',
        orderCardTitle: 'Фармоиш',
        videoAttached: 'Видео замима шуд',
        videoLarge: 'Видео аз ҳад калон аст (макс. 20 МБ).'
      }
    };

    const CATEGORIES = [
      { id: 'all', icon: 'home' },
      { id: 'motherboards', icon: 'motherboard' },
      { id: 'cpus', icon: 'cpu' },
      { id: 'psus', icon: 'psu' },
      { id: 'ssd', icon: 'ssd' },
      { id: 'hdd', icon: 'hdd' },
      { id: 'ram', icon: 'ram' },
      { id: 'laptops', icon: 'laptop' },
      { id: 'cartridges', icon: 'cartridge' },
      { id: 'accessories', icon: 'accessories' }
    ];

    function t(key) {
      const dict = I18N[state?.lang] || I18N.ru;
      return dict[key] ?? I18N.ru[key] ?? key;
    }

    /* ==================== CRISP CANVAS PNG ICON GENERATOR ==================== */
    const ICON_CACHE = new Map();
    function createPngIcon(name, color = '#0D1E42', size = 20) {
      const key = `${name}|${color}|${size}`;
      if (ICON_CACHE.has(key)) return ICON_CACHE.get(key);
      const dpr = Math.min(window.devicePixelRatio || 2, 3);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      const s = size;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = Math.max(1.5, s * 0.088);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const c = s / 2;
      switch (name) {
        case 'home':
          ctx.beginPath();
          ctx.moveTo(s * 0.16, s * 0.48); ctx.lineTo(c, s * 0.16); ctx.lineTo(s * 0.84, s * 0.48);
          ctx.moveTo(s * 0.26, s * 0.42); ctx.lineTo(s * 0.26, s * 0.84); ctx.lineTo(s * 0.74, s * 0.84); ctx.lineTo(s * 0.74, s * 0.42);
          ctx.stroke();
          break;
        case 'motherboard':
          ctx.strokeRect(s * 0.16, s * 0.16, s * 0.68, s * 0.68);
          ctx.strokeRect(s * 0.30, s * 0.30, s * 0.26, s * 0.26);
          ctx.beginPath();
          ctx.moveTo(s * 0.68, s * 0.28); ctx.lineTo(s * 0.68, s * 0.70);
          ctx.moveTo(s * 0.28, s * 0.68); ctx.lineTo(s * 0.56, s * 0.68);
          ctx.stroke();
          break;
        case 'cpu':
          ctx.strokeRect(s * 0.26, s * 0.26, s * 0.48, s * 0.48);
          ctx.strokeRect(s * 0.38, s * 0.38, s * 0.24, s * 0.24);
          for (let i = 0; i < 3; i++) {
            const p = s * (0.34 + i * 0.16);
            ctx.beginPath();
            ctx.moveTo(p, s * 0.12); ctx.lineTo(p, s * 0.26);
            ctx.moveTo(p, s * 0.74); ctx.lineTo(p, s * 0.88);
            ctx.moveTo(s * 0.12, p); ctx.lineTo(s * 0.26, p);
            ctx.moveTo(s * 0.74, p); ctx.lineTo(s * 0.88, p);
            ctx.stroke();
          }
          break;
        case 'psu':
          ctx.strokeRect(s * 0.14, s * 0.26, s * 0.72, s * 0.48);
          ctx.beginPath();
          ctx.moveTo(s * 0.50, s * 0.34); ctx.lineTo(s * 0.38, s * 0.52); ctx.lineTo(s * 0.50, s * 0.52); ctx.lineTo(s * 0.44, s * 0.68); ctx.lineTo(s * 0.60, s * 0.48); ctx.lineTo(s * 0.48, s * 0.48);
          ctx.closePath(); ctx.fill();
          break;
        case 'ssd':
          ctx.strokeRect(s * 0.14, s * 0.30, s * 0.72, s * 0.40);
          ctx.fillRect(s * 0.24, s * 0.42, s * 0.16, s * 0.16);
          ctx.fillRect(s * 0.46, s * 0.42, s * 0.16, s * 0.16);
          ctx.beginPath(); ctx.moveTo(s * 0.72, s * 0.40); ctx.lineTo(s * 0.72, s * 0.60); ctx.stroke();
          break;
        case 'hdd':
          ctx.strokeRect(s * 0.18, s * 0.16, s * 0.64, s * 0.68);
          ctx.beginPath(); ctx.arc(c, s * 0.44, s * 0.18, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(c, s * 0.44, s * 0.04, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.moveTo(s * 0.30, s * 0.72); ctx.lineTo(s * 0.70, s * 0.72); ctx.stroke();
          break;
        case 'ram':
          ctx.strokeRect(s * 0.12, s * 0.30, s * 0.76, s * 0.32);
          for (let i = 0; i < 4; i++) {
            const x = s * (0.20 + i * 0.16);
            ctx.fillRect(x, s * 0.38, s * 0.10, s * 0.14);
            ctx.beginPath(); ctx.moveTo(x + s * 0.05, s * 0.62); ctx.lineTo(x + s * 0.05, s * 0.72); ctx.stroke();
          }
          break;
        case 'laptop':
          ctx.strokeRect(s * 0.20, s * 0.22, s * 0.60, s * 0.42);
          ctx.beginPath(); ctx.moveTo(s * 0.10, s * 0.74); ctx.lineTo(s * 0.90, s * 0.74); ctx.lineTo(s * 0.80, s * 0.64); ctx.lineTo(s * 0.20, s * 0.64); ctx.closePath(); ctx.stroke();
          break;
        case 'cartridge':
          ctx.strokeRect(s * 0.22, s * 0.22, s * 0.56, s * 0.46);
          ctx.fillRect(s * 0.32, s * 0.68, s * 0.36, s * 0.12);
          ctx.beginPath(); ctx.moveTo(s * 0.32, s * 0.36); ctx.lineTo(s * 0.68, s * 0.36); ctx.moveTo(s * 0.32, s * 0.50); ctx.lineTo(s * 0.56, s * 0.50); ctx.stroke();
          break;
        case 'accessories':
          ctx.beginPath(); ctx.roundRect ? ctx.roundRect(s * 0.30, s * 0.18, s * 0.40, s * 0.64, s * 0.20) : ctx.rect(s * 0.30, s * 0.18, s * 0.40, s * 0.64); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(c, s * 0.18); ctx.lineTo(c, s * 0.42); ctx.stroke();
          break;
        case 'search':
          ctx.beginPath(); ctx.arc(s * 0.44, s * 0.44, s * 0.24, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(s * 0.62, s * 0.62); ctx.lineTo(s * 0.84, s * 0.84); ctx.stroke();
          break;
        case 'cart':
          ctx.beginPath();
          ctx.moveTo(s * 0.12, s * 0.20); ctx.lineTo(s * 0.24, s * 0.20); ctx.lineTo(s * 0.34, s * 0.62); ctx.lineTo(s * 0.80, s * 0.62); ctx.lineTo(s * 0.86, s * 0.30); ctx.lineTo(s * 0.28, s * 0.30);
          ctx.stroke();
          ctx.beginPath(); ctx.arc(s * 0.40, s * 0.78, s * 0.07, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(s * 0.72, s * 0.78, s * 0.07, 0, Math.PI * 2); ctx.fill();
          break;
        case 'orders':
          ctx.strokeRect(s * 0.20, s * 0.18, s * 0.60, s * 0.68);
          ctx.beginPath(); ctx.moveTo(s * 0.34, s * 0.36); ctx.lineTo(s * 0.66, s * 0.36); ctx.moveTo(s * 0.34, s * 0.52); ctx.lineTo(s * 0.66, s * 0.52); ctx.moveTo(s * 0.34, s * 0.68); ctx.lineTo(s * 0.54, s * 0.68); ctx.stroke();
          break;
        case 'chat':
          ctx.beginPath();
          ctx.moveTo(s * 0.18, s * 0.22); ctx.lineTo(s * 0.82, s * 0.22); ctx.lineTo(s * 0.82, s * 0.66); ctx.lineTo(s * 0.44, s * 0.66); ctx.lineTo(s * 0.24, s * 0.84); ctx.lineTo(s * 0.24, s * 0.66); ctx.lineTo(s * 0.18, s * 0.66);
          ctx.closePath(); ctx.stroke();
          break;
        case 'ai':
          ctx.beginPath();
          ctx.moveTo(c, s * 0.12); ctx.quadraticCurveTo(c, c, s * 0.88, c); ctx.quadraticCurveTo(c, c, c, s * 0.88); ctx.quadraticCurveTo(c, c, s * 0.12, c); ctx.quadraticCurveTo(c, c, c, s * 0.12);
          ctx.closePath(); ctx.stroke();
          ctx.beginPath(); ctx.arc(c, c, s * 0.08, 0, Math.PI * 2); ctx.fill();
          break;
        case 'admin':
          ctx.beginPath();
          ctx.moveTo(c, s * 0.12); ctx.lineTo(s * 0.82, s * 0.26); ctx.lineTo(s * 0.78, s * 0.58); ctx.quadraticCurveTo(c, s * 0.86, c, s * 0.88); ctx.quadraticCurveTo(c, s * 0.86, s * 0.22, s * 0.58); ctx.lineTo(s * 0.18, s * 0.26);
          ctx.closePath(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(s * 0.36, s * 0.50); ctx.lineTo(s * 0.47, s * 0.61); ctx.lineTo(s * 0.66, s * 0.38); ctx.stroke();
          break;
        case 'settings':
          ctx.beginPath(); ctx.arc(c, c, s * 0.16, 0, Math.PI * 2); ctx.stroke();
          for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(c + Math.cos(a) * s * 0.24, c + Math.sin(a) * s * 0.24);
            ctx.lineTo(c + Math.cos(a) * s * 0.36, c + Math.sin(a) * s * 0.36);
            ctx.stroke();
          }
          break;
        case 'plus':
          ctx.beginPath(); ctx.moveTo(c, s * 0.20); ctx.lineTo(c, s * 0.80); ctx.moveTo(s * 0.20, c); ctx.lineTo(s * 0.80, c); ctx.stroke();
          break;
        case 'upload':
          ctx.beginPath(); ctx.moveTo(c, s * 0.68); ctx.lineTo(c, s * 0.20); ctx.moveTo(s * 0.30, s * 0.38); ctx.lineTo(c, s * 0.18); ctx.lineTo(s * 0.70, s * 0.38); ctx.moveTo(s * 0.18, s * 0.80); ctx.lineTo(s * 0.82, s * 0.80); ctx.stroke();
          break;
        case 'camera':
          ctx.strokeRect(s * 0.14, s * 0.30, s * 0.72, s * 0.48);
          ctx.beginPath(); ctx.moveTo(s * 0.32, s * 0.30); ctx.lineTo(s * 0.38, s * 0.20); ctx.lineTo(s * 0.62, s * 0.20); ctx.lineTo(s * 0.68, s * 0.30); ctx.stroke();
          ctx.beginPath(); ctx.arc(c, s * 0.54, s * 0.14, 0, Math.PI * 2); ctx.stroke();
          break;
        case 'video':
          ctx.strokeRect(s * 0.14, s * 0.28, s * 0.52, s * 0.44);
          ctx.beginPath(); ctx.moveTo(s * 0.66, s * 0.40); ctx.lineTo(s * 0.86, s * 0.28); ctx.lineTo(s * 0.86, s * 0.72); ctx.lineTo(s * 0.66, s * 0.60); ctx.closePath(); ctx.stroke();
          break;
        case 'send':
          ctx.beginPath(); ctx.moveTo(s * 0.14, s * 0.48); ctx.lineTo(s * 0.86, s * 0.18); ctx.lineTo(s * 0.60, s * 0.86); ctx.lineTo(s * 0.46, s * 0.56); ctx.closePath(); ctx.stroke();
          break;
        case 'copy':
          ctx.strokeRect(s * 0.32, s * 0.32, s * 0.50, s * 0.50);
          ctx.beginPath(); ctx.moveTo(s * 0.68, s * 0.32); ctx.lineTo(s * 0.68, s * 0.18); ctx.lineTo(s * 0.18, s * 0.18); ctx.lineTo(s * 0.18, s * 0.68); ctx.lineTo(s * 0.32, s * 0.68); ctx.stroke();
          break;
        case 'trash':
          ctx.beginPath(); ctx.moveTo(s * 0.20, s * 0.28); ctx.lineTo(s * 0.80, s * 0.28); ctx.moveTo(s * 0.38, s * 0.28); ctx.lineTo(s * 0.38, s * 0.18); ctx.lineTo(s * 0.62, s * 0.18); ctx.lineTo(s * 0.62, s * 0.28); ctx.stroke();
          ctx.strokeRect(s * 0.28, s * 0.28, s * 0.44, s * 0.56);
          break;
        case 'edit':
          ctx.beginPath(); ctx.moveTo(s * 0.22, s * 0.78); ctx.lineTo(s * 0.34, s * 0.76); ctx.lineTo(s * 0.78, s * 0.32); ctx.lineTo(s * 0.68, s * 0.22); ctx.lineTo(s * 0.24, s * 0.66); ctx.closePath(); ctx.stroke();
          break;
        case 'check':
          ctx.beginPath(); ctx.moveTo(s * 0.18, s * 0.52); ctx.lineTo(s * 0.42, s * 0.76); ctx.lineTo(s * 0.84, s * 0.26); ctx.stroke();
          break;
        case 'close':
          ctx.beginPath(); ctx.moveTo(s * 0.22, s * 0.22); ctx.lineTo(s * 0.78, s * 0.78); ctx.moveTo(s * 0.78, s * 0.22); ctx.lineTo(s * 0.22, s * 0.78); ctx.stroke();
          break;
        case 'bell':
          ctx.beginPath(); ctx.moveTo(s * 0.24, s * 0.68); ctx.lineTo(s * 0.76, s * 0.68); ctx.quadraticCurveTo(s * 0.72, s * 0.58, s * 0.70, s * 0.44); ctx.arc(c, s * 0.44, s * 0.20, 0, Math.PI, true); ctx.quadraticCurveTo(s * 0.28, s * 0.58, s * 0.24, s * 0.68); ctx.stroke();
          ctx.beginPath(); ctx.arc(c, s * 0.78, s * 0.06, 0, Math.PI * 2); ctx.fill();
          break;
        case 'truck':
          ctx.strokeRect(s * 0.12, s * 0.28, s * 0.48, s * 0.38);
          ctx.beginPath(); ctx.moveTo(s * 0.60, s * 0.40); ctx.lineTo(s * 0.78, s * 0.40); ctx.lineTo(s * 0.88, s * 0.54); ctx.lineTo(s * 0.88, s * 0.66); ctx.lineTo(s * 0.60, s * 0.66); ctx.stroke();
          ctx.beginPath(); ctx.arc(s * 0.30, s * 0.72, s * 0.08, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(s * 0.72, s * 0.72, s * 0.08, 0, Math.PI * 2); ctx.fill();
          break;
        case 'moon':
          ctx.beginPath(); ctx.arc(c, c, s * 0.30, 0.35 * Math.PI, 1.85 * Math.PI); ctx.quadraticCurveTo(s * 0.46, s * 0.48, c + Math.cos(0.35 * Math.PI) * s * 0.30, c + Math.sin(0.35 * Math.PI) * s * 0.30); ctx.stroke();
          break;
        case 'sun':
          ctx.beginPath(); ctx.arc(c, c, s * 0.18, 0, Math.PI * 2); ctx.stroke();
          for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath(); ctx.moveTo(c + Math.cos(a) * s * 0.28, c + Math.sin(a) * s * 0.28); ctx.lineTo(c + Math.cos(a) * s * 0.38, c + Math.sin(a) * s * 0.38); ctx.stroke();
          }
          break;
        case 'snowflake':
          for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath(); ctx.moveTo(c, c); ctx.lineTo(c + Math.cos(a) * s * 0.36, c + Math.sin(a) * s * 0.36); ctx.stroke();
          }
          break;
        case 'phone':
          ctx.beginPath(); ctx.moveTo(s * 0.28, s * 0.18); ctx.lineTo(s * 0.40, s * 0.18); ctx.lineTo(s * 0.44, s * 0.36); ctx.lineTo(s * 0.34, s * 0.44); ctx.quadraticCurveTo(s * 0.44, s * 0.62, s * 0.56, s * 0.66); ctx.lineTo(s * 0.64, s * 0.56); ctx.lineTo(s * 0.82, s * 0.60); ctx.lineTo(s * 0.82, s * 0.72); ctx.quadraticCurveTo(s * 0.60, s * 0.90, s * 0.28, s * 0.58); ctx.quadraticCurveTo(s * 0.16, s * 0.40, s * 0.28, s * 0.18); ctx.stroke();
          break;
        case 'logout':
          ctx.beginPath(); ctx.moveTo(s * 0.46, s * 0.18); ctx.lineTo(s * 0.20, s * 0.18); ctx.lineTo(s * 0.20, s * 0.82); ctx.lineTo(s * 0.46, s * 0.82); ctx.moveTo(s * 0.40, c); ctx.lineTo(s * 0.84, c); ctx.moveTo(s * 0.68, s * 0.34); ctx.lineTo(s * 0.84, c); ctx.lineTo(s * 0.68, s * 0.66); ctx.stroke();
          break;
        case 'eye':
          ctx.beginPath(); ctx.moveTo(s * 0.12, c); ctx.quadraticCurveTo(c, s * 0.18, s * 0.88, c); ctx.quadraticCurveTo(c, s * 0.82, s * 0.12, c); ctx.stroke();
          ctx.beginPath(); ctx.arc(c, c, s * 0.11, 0, Math.PI * 2); ctx.fill();
          break;
        case 'wrench':
          ctx.beginPath(); ctx.moveTo(s * 0.26, s * 0.74); ctx.lineTo(s * 0.60, s * 0.40); ctx.stroke();
          ctx.beginPath(); ctx.arc(s * 0.68, s * 0.32, s * 0.14, 0.4, Math.PI * 1.8); ctx.stroke();
          break;
        default:
          ctx.beginPath(); ctx.arc(c, c, s * 0.26, 0, Math.PI * 2); ctx.stroke();
      }
      const url = canvas.toDataURL('image/png');
      ICON_CACHE.set(key, url);
      return url;
    }

    function iconImg(name, color = '#0D1E42', size = 18) {
      const src = createPngIcon(name, color, size);
      return `<img class="png-icon" src="${src}" width="${size}" height="${size}" alt="" />`;
    }

    /* ==================== BRAND LOGO CANVAS GENERATOR ==================== */
    function generateBrandLogoDataUrl(subText) {
      const w = 540, h = 340;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, w, h);

      // Laptop gradient
      const grad = ctx.createLinearGradient(120, 210, 420, 40);
      grad.addColorStop(0, '#0D1E42');
      grad.addColorStop(0.55, '#1D4ED8');
      grad.addColorStop(1, '#0EA5E9');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 10;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      // Open laptop screen
      ctx.beginPath();
      ctx.roundRect(148, 42, 244, 146, 14);
      ctx.stroke();

      // Laptop keyboard deck
      ctx.beginPath();
      ctx.moveTo(148, 192);
      ctx.lineTo(392, 192);
      ctx.lineTo(426, 224);
      ctx.lineTo(114, 224);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Trackpad
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(240, 202, 60, 14, 4);
      ctx.fill();

      // Gear inside screen
      ctx.save();
      ctx.translate(270, 114);
      ctx.fillStyle = '#1D4ED8';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a1 = (i * Math.PI * 2) / 10;
        const a2 = a1 + 0.24;
        const rIn = 31, rOut = 43;
        ctx.lineTo(Math.cos(a1) * rOut, Math.sin(a1) * rOut);
        ctx.lineTo(Math.cos(a2) * rOut, Math.sin(a2) * rOut);
        ctx.lineTo(Math.cos(a2 + 0.14) * rIn, Math.sin(a2 + 0.14) * rIn);
      }
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Diagonal Wrench across gear
      ctx.save();
      ctx.translate(270, 114);
      ctx.rotate(-Math.PI / 4);
      const wg = ctx.createLinearGradient(-46, 0, 46, 0);
      wg.addColorStop(0, '#0D1E42');
      wg.addColorStop(0.55, '#1D4ED8');
      wg.addColorStop(1, '#0EA5E9');
      ctx.fillStyle = wg;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(-48, -9, 96, 18, 6);
      ctx.fill();
      ctx.stroke();
      // Wrench heads
      ctx.beginPath(); ctx.arc(-48, 0, 15, 0.55, Math.PI * 2 - 0.55); ctx.lineTo(-42, 0); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(48, 0, 15, Math.PI + 0.55, Math.PI - 0.55); ctx.lineTo(42, 0); ctx.closePath(); ctx.fill();
      ctx.restore();

      // Circuit traces (left blue)
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(222, 114); ctx.lineTo(132, 114); ctx.lineTo(116, 94);
      ctx.moveTo(214, 134); ctx.lineTo(118, 134); ctx.lineTo(100, 152);
      ctx.stroke();
      [[112, 90, '#1D4ED8'], [96, 156, '#1D4ED8']].forEach(([x, y, col]) => {
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = col; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });

      // Top-right cyan arch trace
      ctx.strokeStyle = '#0EA5E9';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(300, 74); ctx.lineTo(352, 24); ctx.lineTo(432, 24); ctx.lineTo(432, 68); ctx.lineTo(408, 92);
      ctx.stroke();

      // Orange accent trace (right)
      ctx.strokeStyle = '#F97316';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(318, 106); ctx.lineTo(398, 106); ctx.lineTo(416, 88);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#F97316'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(420, 84, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Lower right cyan trace
      ctx.strokeStyle = '#0EA5E9';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(316, 132); ctx.lineTo(422, 132); ctx.lineTo(442, 114);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0EA5E9'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(446, 110, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Mouse on right deck
      ctx.fillStyle = '#1D4ED8';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(334, 152, 34, 52, 17);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath(); ctx.moveTo(351, 156); ctx.lineTo(351, 174); ctx.stroke();

      // Wordmark: PC & LAPTOP
      ctx.textBaseline = 'alphabetic';
      ctx.font = '800 54px "Segoe UI", Arial, sans-serif';
      const wPC = ctx.measureText('PC ').width;
      const wAmp = ctx.measureText('& ').width;
      const wLap = ctx.measureText('LAPTOP').width;
      const startX = (w - (wPC + wAmp + wLap)) / 2;
      ctx.fillStyle = '#0D1E42';
      ctx.fillText('PC ', startX, 286);
      ctx.fillStyle = '#0EA5E9';
      ctx.fillText('& ', startX + wPC, 286);
      ctx.fillStyle = '#0D1E42';
      ctx.fillText('LAPTOP', startX + wPC + wAmp, 286);

      // Subtitle
      ctx.font = '600 18px "Segoe UI", Arial, sans-serif';
      ctx.fillStyle = '#1D4ED8';
      ctx.textAlign = 'center';
      ctx.fillText(subText || 'СЕРВИС • ПРОДАЖА • АКСЕССУАРЫ', w / 2, 316);

      return canvas.toDataURL('image/png');
    }

    function getActiveLogoUrl() {
      if (state.settings.customLogo) return state.settings.customLogo;
      return generateBrandLogoDataUrl(t('subtitle'));
    }

    /* ==================== HARDWARE PRODUCT PNG ILLUSTRATION GENERATOR ==================== */
    function generateProductArt(category, label, accent) {
      const w = 480, h = 360;
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#0D1E42');
      bg.addColorStop(1, '#1E3A8A');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      // Glow circle
      const glow = ctx.createRadialGradient(w / 2, h / 2 - 14, 12, w / 2, h / 2 - 14, 160);
      glow.addColorStop(0, accent || 'rgba(14,165,233,0.45)');
      glow.addColorStop(1, 'rgba(14,165,233,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Central hardware icon (large crisp)
      ctx.save();
      ctx.translate(w / 2 - 64, h / 2 - 86);
      const ic = new Image();
      ctx.strokeStyle = '#FFFFFF';
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(0, 0, 128, 128, 28);
      ctx.fill();
      ctx.stroke();

      // Draw crisp category shape inside
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 6;
      if (category === 'cpus') {
        ctx.strokeRect(30, 30, 68, 68);
        ctx.fillStyle = '#0EA5E9';
        ctx.fillRect(46, 46, 36, 36);
      } else if (category === 'ram') {
        ctx.strokeRect(18, 42, 92, 42);
        for (let i = 0; i < 4; i++) ctx.fillRect(26 + i * 20, 50, 14, 22);
      } else if (category === 'ssd' || category === 'hdd') {
        ctx.strokeRect(24, 34, 80, 58);
        ctx.beginPath(); ctx.arc(64, 62, 16, 0, Math.PI * 2); ctx.stroke();
      } else if (category === 'laptops') {
        ctx.strokeRect(26, 26, 76, 54);
        ctx.beginPath(); ctx.moveTo(16, 94); ctx.lineTo(112, 94); ctx.stroke();
      } else {
        ctx.strokeRect(28, 28, 72, 72);
        ctx.beginPath(); ctx.moveTo(42, 64); ctx.lineTo(86, 64); ctx.moveTo(64, 42); ctx.lineTo(64, 86); ctx.stroke();
      }
      ctx.restore();

      // Label band
      ctx.fillStyle = 'rgba(7, 13, 26, 0.72)';
      ctx.fillRect(0, h - 76, w, 76);
      ctx.fillStyle = '#38BDF8';
      ctx.font = '700 13px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('PC & LAPTOP • TJ', w / 2, h - 48);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 20px "Segoe UI", Arial, sans-serif';
      ctx.fillText(label, w / 2, h - 22);

      return canvas.toDataURL('image/png');
    }

    /* ==================== STATE & STORAGE ==================== */
    const LS_PREFIX = 'pcl_v2_';
    const REMOTE_COLLECTIONS = { products: 'products', orders: 'orders', messages: 'messages', notifications: 'notifications', settings: 'settings' };
    let remoteReady = false;
    let remoteSnapshots = {};
    let remoteChains = {};
    let remotePending = {};
    let serverSyncTimer = null;

    function lsGet(k, def) {
      try {
        const raw = localStorage.getItem(LS_PREFIX + k);
        return raw ? JSON.parse(raw) : def;
      } catch (_e) { return def; }
    }
    function cacheSet(k, v) {
      try { localStorage.setItem(LS_PREFIX + k, JSON.stringify(v)); } catch (_e) {}
    }
    function lsSet(k, v) {
      cacheSet(k, v);
      if (remoteReady && k === 'cart' && state.user) return queueCartSync(v);
      if (remoteReady && REMOTE_COLLECTIONS[k] && state.user) return queueRemoteSync(k, v);
      return Promise.resolve();
    }

    async function apiRequest(url, options = {}) {
      const opts = { credentials: 'same-origin', ...options };
      opts.headers = { ...(options.headers || {}) };
      if (options.body && !(options.body instanceof FormData) && typeof options.body !== 'string') {
        opts.headers['Content-Type'] = 'application/json';
        opts.body = JSON.stringify(options.body);
      }
      const response = await fetch(url, opts);
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || `Ошибка ${response.status}`);
      return payload;
    }

    function makeSnapshot(value) {
      return Array.isArray(value) ? new Map(value.filter(x => x && x.id).map(x => [String(x.id), JSON.stringify(x)])) : JSON.stringify(value || {});
    }

    async function syncRemoteValue(key, value) {
      const collection = REMOTE_COLLECTIONS[key];
      if (!collection || !state.user) return;
      const previous = remoteSnapshots[key];
      if (Array.isArray(value)) {
        const next = makeSnapshot(value);
        const prev = previous instanceof Map ? previous : new Map();
        for (const item of value) {
          if (!item || !item.id) continue;
          const id = String(item.id);
          const encoded = JSON.stringify(item);
          if (prev.get(id) !== encoded) {
            await apiRequest(`/api/data/${collection}/${encodeURIComponent(id)}`, { method: 'PUT', body: item });
          }
        }
        for (const id of prev.keys()) {
          if (!next.has(id)) {
            await apiRequest(`/api/data/${collection}/${encodeURIComponent(id)}`, { method: 'DELETE' });
          }
        }
        remoteSnapshots[key] = next;
      } else {
        const encoded = JSON.stringify(value || {});
        if (previous !== encoded) {
          await apiRequest(`/api/data/${collection}/main`, { method: 'PUT', body: { ...value, id: 'main' } });
        }
        remoteSnapshots[key] = encoded;
      }
    }

    function queueRemoteSync(key, value) {
      const snapshot = Array.isArray(value) ? value.map(x => ({ ...x })) : { ...value };
      remotePending[key] = (remotePending[key] || 0) + 1;
      const previous = remoteChains[key] || Promise.resolve();
      const task = previous.catch(() => {}).then(() => syncRemoteValue(key, snapshot)).catch(error => {
        if (state.user) showToast(`Не удалось сохранить: ${error.message}`, 'error');
      }).finally(() => { remotePending[key] = Math.max(0, (remotePending[key] || 1) - 1); });
      remoteChains[key] = task;
      return task;
    }

    function queueCartSync(value) {
      const snapshot = Array.isArray(value) ? value.map(x => ({ ...x })) : [];
      remotePending.cart = (remotePending.cart || 0) + 1;
      const previous = remoteChains.cart || Promise.resolve();
      const task = previous.catch(() => {}).then(() => apiRequest('/api/cart', { method: 'PUT', body: { items: snapshot } })).catch(error => {
        if (state.user) showToast(`Не удалось сохранить корзину: ${error.message}`, 'error');
      }).finally(() => { remotePending.cart = Math.max(0, (remotePending.cart || 1) - 1); });
      remoteChains.cart = task;
      return task;
    }

    function setAdminDirectory(admins) {
      const list = Array.isArray(admins) ? admins : [];
      ADMIN_1 = list[0] || { id: 'admin_amirjan', phone: '', firstName: 'Администратор', lastName: '', displayName: 'Администратор', role: 'superadmin' };
      ADMIN_2 = list[1] || { id: 'admin_khurshed', phone: '', firstName: 'Администратор 2', lastName: '', displayName: 'Администратор 2', role: 'admin' };
      if (!list.some(a => a.id === state?.selectedAdminChat)) state.selectedAdminChat = list[0]?.id || '';
    }

    async function loadServerData() {
      const data = await apiRequest('/api/bootstrap');
      const localProducts = Array.isArray(state.products) ? state.products : [];
      state.products = data.products?.length ? data.products : (isAdmin() ? localProducts : []);
      state.orders = data.orders || [];
      state.cart = data.cart || [];
      state.messages = data.messages || [];
      state.notifications = data.notifications || [];
      if (data.settings) state.settings = { ...state.settings, ...data.settings };
      ['products', 'orders', 'messages', 'notifications', 'cart'].forEach(key => cacheSet(key, state[key]));
      // Snapshot the server's actual records; local starter products must still be uploaded by the admin.
      remoteSnapshots.products = makeSnapshot(data.products || []);
      remoteSnapshots.orders = makeSnapshot(data.orders || []);
      remoteSnapshots.messages = makeSnapshot(data.messages || []);
      remoteSnapshots.notifications = makeSnapshot(data.notifications || []);
      remoteSnapshots.settings = JSON.stringify(data.settings || {});
      cacheSet('settings', state.settings);
      remoteReady = true;
      if (!data.products?.length && isAdmin() && state.products.length) await queueRemoteSync('products', state.products);
      if (!data.settings && isAdmin()) await queueRemoteSync('settings', state.settings);
      applyThemeAndLogo();
      updateNavBadges();
    }

    async function refreshServerData() {
      if (!remoteReady || !state.user || Object.values(remotePending).some(n => n > 0)) return;
      try {
        const data = await apiRequest('/api/sync');
        const changed = [];
        for (const key of ['products', 'orders', 'messages', 'notifications', 'cart']) {
          const incoming = data[key] || [];
          if (JSON.stringify(state[key]) !== JSON.stringify(incoming)) {
            state[key] = incoming;
            cacheSet(key, incoming);
            remoteSnapshots[key] = makeSnapshot(incoming);
            changed.push(key);
          }
        }
        if (data.settings && JSON.stringify(state.settings) !== JSON.stringify(data.settings)) {
          state.settings = { ...state.settings, ...data.settings };
          cacheSet('settings', state.settings);
          remoteSnapshots.settings = JSON.stringify(data.settings);
          applyThemeAndLogo();
          changed.push('settings');
        }
        if (changed.length) {
          updateNavBadges();
          if (changed.includes('messages') && state.tab === 'chat') {
            const oldInput = document.getElementById('chat-text-in');
            const draft = oldInput?.value || '';
            const hadFocus = document.activeElement?.id === 'chat-text-in';
            const caret = oldInput?.selectionStart ?? draft.length;
            renderCurrentView();
            const newInput = document.getElementById('chat-text-in');
            if (newInput && draft) {
              newInput.value = draft;
              if (hadFocus) { newInput.focus(); newInput.setSelectionRange(caret, caret); }
            }
          } else if ((changed.includes('orders') && ['orders', 'chat'].includes(state.tab)) ||
                     (changed.includes('cart') && state.tab === 'cart') ||
                     (changed.includes('products') && state.tab === 'catalog')) renderCurrentView();
        }
      } catch (_error) {
        // A temporary network interruption should not clear the locally cached screen.
      }
    }

    function startServerSync() {
      if (serverSyncTimer) clearInterval(serverSyncTimer);
      serverSyncTimer = setInterval(refreshServerData, 4000);
    }

    // Admin profiles are loaded from the server. No admin passwords or secrets live in this file.
    let ADMIN_1 = { id: 'admin_amirjan', phone: '', firstName: 'Администратор', lastName: '', displayName: 'Администратор', role: 'superadmin' };
    let ADMIN_2 = { id: 'admin_khurshed', phone: '', firstName: 'Администратор 2', lastName: '', displayName: 'Администратор 2', role: 'admin' };

    const state = {
      lang: lsGet('lang', 'ru'),
      dark: lsGet('dark', false),
      snow: lsGet('snow', true),
      user: null,
      tab: 'catalog',
      adminSubtab: 'publish',
      selectedCat: 'all',
      searchQuery: '',
      orderFilter: 'all',
      selectedAdminChat: 'admin_amirjan',
      selectedBuyerThread: null,
      products: lsGet('products', []),
      cart: lsGet('cart', []),
      orders: lsGet('orders', []),
      messages: lsGet('messages', []),
      notifications: lsGet('notifications', []),
      aiChat: lsGet('ai_chat', []),
      aiProductCache: lsGet('ai_prod_cache', {}),
      settings: lsGet('settings', {
        storeTitle: 'PC & LAPTOP',
        storeSubtitle: 'СЕРВИС • ПРОДАЖА • АКСЕССУАРЫ',
        dushanbeCityCard: '+992077380900',
        snowDefault: true,
        customLogo: ''
      }),
      aiConfig: lsGet('ai_config', {
        enabled: true,
        provider: 'auto',
        apiKey: '',
        openaiApiKey: '',
        model: 'gemini-2.5-flash',
        openaiModel: 'gpt-4o-mini',
        customModel: '',
        temperature: 0.25,
        systemPrompt: '',
        verified: false,
        lastCheckedAt: null,
        lastLatencyMs: null,
        lastError: '',
        lastTestReply: '',
        availableModels: []
      }),
      checkout: {
        street: '',
        house: '',
        note: '',
        payMethod: 'cash',
        receiptData: ''
      },
      publishDraft: {
        photo: '',
        title: '',
        title_tjk: '',
        price: '',
        condition: 'new',
        stock: '1',
        category: 'auto',
        description: '',
        description_tjk: '',
        autoDetect: true,
        aiDetection: null
      },
      aiPendingPhoto: ''
    };
    /* ==================== AI PROVIDER & LIVE VERIFICATION ENGINE ==================== */
    const FALLBACK_MODELS = {
      gemini: [
        { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', vision: true, fast: true, recommended: true },
        { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro', vision: true, fast: false, recommended: true },
        { id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash', vision: true, fast: true, recommended: false }
      ],
      openai: [
        { id: 'gpt-4o-mini', name: 'GPT-4o Mini', vision: true, fast: true, recommended: true },
        { id: 'gpt-4o', name: 'GPT-4o', vision: true, fast: false, recommended: true },
        { id: 'gpt-4.1-mini', name: 'GPT-4.1 Mini', vision: true, fast: true, recommended: false }
      ]
    };

    function getCleanApiKey(cfg = state.aiConfig) {
      return String(cfg.apiKey || cfg.openaiApiKey || '').replace(/\s+/g, '').trim();
    }

    function detectProviderFromKey(key, configuredProvider = 'auto') {
      const k = String(key || '').trim();
      if (configuredProvider === 'gemini') return 'gemini';
      if (configuredProvider === 'openai') return 'openai';
      if (k.startsWith('AIza')) return 'gemini';
      if (k.startsWith('sk-')) return 'openai';
      return 'gemini';
    }

    function getActiveModelId(cfg = state.aiConfig) {
      const custom = String(cfg.customModel || '').trim();
      if (custom) return custom;
      const prov = detectProviderFromKey(getCleanApiKey(cfg), cfg.provider);
      if (cfg.model) return cfg.model;
      return prov === 'openai' ? (cfg.openaiModel || 'gpt-4o-mini') : 'gemini-2.5-flash';
    }

    async function verifyAndFetchModels(rawKey, configuredProvider = 'auto', testModelOverride = '') {
      const key = String(rawKey || '').replace(/\s+/g, '').trim();
      if (!key) {
        return { ok: false, provider: detectProviderFromKey('', configuredProvider), error: state.lang === 'tjk' ? 'Лутфан калиди API-ро ворид кунед.' : 'Пожалуйста, введите API ключ.' };
      }
      const provider = detectProviderFromKey(key, configuredProvider);
      const t0 = performance.now();

      try {
        if (provider === 'gemini') {
          const listResp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`);
          if (!listResp.ok) {
            let detail = `HTTP ${listResp.status}`;
            try { const ej = await listResp.json(); detail = ej?.error?.message || detail; } catch (_e) {}
            if (listResp.status === 400 || listResp.status === 401 || listResp.status === 403) {
              return { ok: false, provider, error: `${detail} (Проверьте правильность ключа AIza... и включён ли Generative Language API)` };
            }
            if (listResp.status === 429) {
              return { ok: false, provider, error: `${detail} (Превышена квота / лимит запросов)` };
            }
            return { ok: false, provider, error: detail };
          }
          const listData = await listResp.json();
          const rawModels = Array.isArray(listData.models) ? listData.models : [];
          const filtered = rawModels
            .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
            .map(m => {
              const id = String(m.name || '').replace(/^models\//, '');
              const lower = id.toLowerCase();
              const isNonVision = lower.includes('embedding') || lower.includes('tts') || lower.includes('imagen') || lower.includes('aqa');
              return {
                id,
                name: m.displayName || id,
                vision: !isNonVision,
                fast: lower.includes('flash') || lower.includes('lite'),
                recommended: lower === 'gemini-2.5-flash' || lower === 'gemini-2.5-pro' || lower === 'gemini-2.0-flash'
              };
            })
            .filter(m => m.vision)
            .sort((a, b) => (b.recommended - a.recommended) || (b.fast - a.fast) || a.id.localeCompare(b.id));

          const chosenModel = testModelOverride || (filtered[0]?.id || 'gemini-2.5-flash');
          // Lightweight ping test
          const pingResp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(chosenModel)}:generateContent?key=${encodeURIComponent(key)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'Reply with OK only.' }] }] })
          });
          const latencyMs = Math.round(performance.now() - t0);
          let replySnippet = '';
          if (pingResp.ok) {
            const pd = await pingResp.json();
            replySnippet = (pd?.candidates?.[0]?.content?.parts?.[0]?.text || 'OK').trim().slice(0, 80);
          } else {
            let errDetail = `HTTP ${pingResp.status}`;
            try { const ej = await pingResp.json(); errDetail = ej?.error?.message || errDetail; } catch (_e) {}
            return { ok: false, provider, models: filtered, selectedModel: chosenModel, latencyMs, error: `Модель ${chosenModel}: ${errDetail}` };
          }
          return { ok: true, provider, models: filtered.length ? filtered : FALLBACK_MODELS.gemini, selectedModel: chosenModel, latencyMs, replySnippet };
        } else {
          // OpenAI verification
          const listResp = await fetch('https://api.openai.com/v1/models', {
            headers: { 'Authorization': `Bearer ${key}` }
          });
          if (!listResp.ok) {
            let detail = `HTTP ${listResp.status}`;
            try { const ej = await listResp.json(); detail = ej?.error?.message || detail; } catch (_e) {}
            return { ok: false, provider, error: detail };
          }
          const listData = await listResp.json();
          const rawModels = Array.isArray(listData.data) ? listData.data : [];
          const filtered = rawModels
            .map(m => m.id)
            .filter(id => /^(gpt-4o|gpt-4\.1|gpt-5|o4-mini)/i.test(id) && !/audio|realtime|transcribe|tts|whisper|embedding/i.test(id))
            .map(id => ({
              id,
              name: id,
              vision: true,
              fast: /mini|nano/i.test(id),
              recommended: /^(gpt-4o-mini|gpt-4o|gpt-4\.1-mini)$/i.test(id)
            }))
            .sort((a, b) => (b.recommended - a.recommended) || (b.fast - a.fast) || a.id.localeCompare(b.id));

          const chosenModel = testModelOverride || (filtered[0]?.id || 'gpt-4o-mini');
          const pingResp = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
            body: JSON.stringify({
              model: chosenModel,
              messages: [{ role: 'user', content: 'Reply with OK only.' }],
              max_tokens: 12
            })
          });
          const latencyMs = Math.round(performance.now() - t0);
          if (!pingResp.ok) {
            let errDetail = `HTTP ${pingResp.status}`;
            try { const ej = await pingResp.json(); errDetail = ej?.error?.message || errDetail; } catch (_e) {}
            return { ok: false, provider, models: filtered, selectedModel: chosenModel, latencyMs, error: `Модель ${chosenModel}: ${errDetail}` };
          }
          const pd = await pingResp.json();
          const replySnippet = (pd?.choices?.[0]?.message?.content || 'OK').trim().slice(0, 80);
          return { ok: true, provider, models: filtered.length ? filtered : FALLBACK_MODELS.openai, selectedModel: chosenModel, latencyMs, replySnippet };
        }
      } catch (err) {
        return {
          ok: false,
          provider,
          error: (state.lang === 'tjk' ? 'Хатогии шабака: ' : 'Ошибка сети или CORS: ') + (err?.message || String(err))
        };
      }
    }

    /* ==================== UNIFIED AI CALLER ==================== */
    async function callAI(userText, imageDataUrl = null, isProductVision = false) {
      const langName = state.lang === 'tjk' ? 'Tajik Cyrillic (Тоҷикӣ)' : 'Russian (Русский)';
      const catalogSummary = state.products.map(p => `${p.id}|${p.title}|${p.category}|${p.price} TJS`).join('\n');
      const visionPrompt = `You are a senior PC & laptop hardware identification expert.
Examine the product photo closely: read any printed labels, stickers, sockets, ports, RAM/SSD capacities, form factors, model numbers, and box text.
Return STRICT JSON ONLY (no markdown, no emojis) with this exact structure:
{
  "is_valid_tech_item": true,
  "title_ru": "Exact concise Russian title with brand/model/specs",
  "title_tjk": "Exact concise Tajik title with brand/model/specs",
  "category": "ONE STRICT SLUG FROM: motherboards | cpus | psus | ssd | hdd | ram | laptops | cartridges | accessories",
  "category_reason_ru": "Brief explanation of visual clues",
  "category_reason_tjk": "Brief explanation in Tajik",
  "brand": "Detected brand or Unknown",
  "model": "Detected model or empty string",
  "condition": "new | used | refurbished | unknown",
  "key_specs_ru": ["spec 1", "spec 2", "spec 3"],
  "key_specs_tjk": ["spec 1", "spec 2", "spec 3"],
  "description_ru": "Clear helpful Russian description",
  "description_tjk": "Clear helpful Tajik description",
  "confidence": 0
}`;
      const sysPrompt = isProductVision
        ? visionPrompt
        : (state.aiConfig.systemPrompt || `You are the AI technician for "PC & LAPTOP" in Hamadoni, Tajikistan. Answer concisely and helpfully in ${langName}. Do NOT use any emojis. Here is the store inventory (id|title|category|price):\n${catalogSummary}\nWhen appropriate, recommend matching store items by ending with [RECOMMEND:id1,id2] using exact product IDs.`);

      if (!state.aiConfig.enabled) {
        return { text: offlineAIFallback(userText, isProductVision), source: 'offline', model: 'offline' };
      }

      const apiKey = getCleanApiKey(state.aiConfig);
      const provider = detectProviderFromKey(apiKey, state.aiConfig.provider);
      const modelId = getActiveModelId(state.aiConfig);
      const temp = Number(state.aiConfig.temperature ?? 0.25);

      // 1. OpenAI if configured
      if (provider === 'openai' && apiKey) {
        try {
          const content = [{ type: 'text', text: userText }];
          if (imageDataUrl) content.push({ type: 'image_url', image_url: { url: imageDataUrl } });
          const resp = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
            body: JSON.stringify({
              model: modelId,
              messages: [{ role: 'system', content: sysPrompt }, { role: 'user', content }],
              temperature: temp,
              ...(isProductVision ? { response_format: { type: 'json_object' } } : {})
            })
          });
          if (resp.ok) {
            const data = await resp.json();
            const txt = data?.choices?.[0]?.message?.content;
            if (txt) return { text: txt, source: 'openai', model: modelId };
          }
        } catch (_e) {}
      }

      // 2. Google Gemini (requires saved key)
      if (provider === 'gemini' && apiKey) {
        try {
          const parts = [{ text: userText }];
          if (imageDataUrl && imageDataUrl.includes(',')) {
            const mime = imageDataUrl.split(';')[0].split(':')[1] || 'image/jpeg';
            const b64 = imageDataUrl.split(',')[1];
            parts.push({ inlineData: { mimeType: mime, data: b64 } });
          }
          const gModel = modelId || 'gemini-2.5-flash';
          const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(gModel)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ role: 'user', parts }],
              systemInstruction: { parts: [{ text: sysPrompt }] },
              generationConfig: {
                temperature: temp,
                ...(isProductVision ? { responseMimeType: 'application/json' } : {})
              }
            })
          });
          if (resp.ok) {
            const data = await resp.json();
            const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (txt) return { text: txt, source: 'gemini', model: gModel };
          } else {
            let errDetail = `HTTP ${resp.status}`;
            try { const ej = await resp.json(); errDetail = ej?.error?.message || errDetail; } catch (_e) {}
            if (isProductVision) {
              return { text: JSON.stringify({ confidence: 0, category_reason_ru: `Ошибка Gemini API (${gModel}): ${errDetail}` }), source: 'offline', model: gModel, error: errDetail };
            }
          }
        } catch (err) {
          if (isProductVision) {
            return { text: JSON.stringify({ confidence: 0, category_reason_ru: `Ошибка сети при запросе к Gemini: ${err?.message || err}` }), source: 'offline', model: modelId, error: String(err) };
          }
        }
      }

      // 3. Smart offline fallback
      return { text: offlineAIFallback(userText, isProductVision), source: 'offline', model: 'offline' };
    }

    function catLabel(id) {
      if (id === 'all') return t('allCats');
      return t('cat_' + id) || id;
    }

    function isSuperAdmin(u = state.user) {
      return !!u && u.role === 'superadmin';
    }
    function isAdmin(u = state.user) {
      return !!u && (u.role === 'admin' || u.role === 'superadmin');
    }

    function normalizePhone(raw) {
      const digits = String(raw || '').replace(/\D+/g, '');
      if (digits.length === 9) return '+992' + digits;
      if (digits.length === 12 && digits.startsWith('992')) return '+' + digits;
      if (digits.startsWith('0') && digits.length === 10) return '+992' + digits.slice(1);
      return '+' + digits;
    }

    function escapeHtml(s) {
      return String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function seedStarterProductsIfEmpty() {
      if (state.products && state.products.length > 0) return;
      const starters = [
        { id: 'p_mb1', category: 'motherboards', title: 'ASUS Prime B550M-A', price: 1180, condition: 'new', stock: 3, description: 'Надёжная материнская плата AM4 с поддержкой DDR4, M.2 NVMe и PCIe 4.0.', description_tjk: 'Платаи модарии боэътимод бо дастгирии AM4, DDR4 ва M.2 NVMe.' },
        { id: 'p_cpu1', category: 'cpus', title: 'Intel Core i5-12400F', price: 1650, condition: 'new', stock: 4, description: '6 ядер / 12 потоков, до 4.4 ГГц. Отлично подходит для игр и работы.', description_tjk: '6 ҳаста / 12 ҷараён, то 4.4 ГГц. Барои бозиҳо ва кор беҳтарин.' },
        { id: 'p_psu1', category: 'psus', title: 'Corsair CV550 550W', price: 590, condition: 'new', stock: 5, description: 'Блок питания 80+ Bronze с тихим вентилятором и защитой от перегрузки.', description_tjk: 'Блоки таъминоти 550W 80+ Bronze бо вентилятори ором.' },
        { id: 'p_ssd1', category: 'ssd', title: 'Samsung 980 NVMe 500GB', price: 620, condition: 'new', stock: 6, description: 'Скоростной SSD M.2 NVMe до 3100 МБ/с для быстрой загрузки системы.', description_tjk: 'SSD-и тези M.2 NVMe то 3100 МБ/с барои кори фаврӣ.' },
        { id: 'p_hdd1', category: 'hdd', title: 'WD Blue 1TB HDD', price: 480, condition: 'new', stock: 4, description: 'Классический жёсткий диск 3.5" 7200 RPM для хранения фото, видео и файлов.', description_tjk: 'Диски сахти 1TB 7200 RPM барои нигоҳдории файлҳо.' },
        { id: 'p_ram1', category: 'ram', title: 'Kingston Fury DDR4 16GB', price: 440, condition: 'new', stock: 8, description: 'Оперативная память 3200 МГц с радиатором охлаждения.', description_tjk: 'Хотираи фаврии DDR4 16GB 3200 МГц бо хунуккунак.' },
        { id: 'p_lap1', category: 'laptops', title: 'Lenovo IdeaPad 3 Core i5', price: 5450, condition: 'new', stock: 2, description: 'Экран 15.6" Full HD, Core i5, 8GB RAM, 512GB SSD. Идеален для учёбы и офиса.', description_tjk: 'Ноутбуки 15.6" Full HD, Core i5, 8GB RAM, 512GB SSD.' },
        { id: 'p_crt1', category: 'cartridges', title: 'HP 85A (CE285A)', price: 145, condition: 'new', stock: 12, description: 'Качественный лазерный картридж для принтеров HP LaserJet Pro.', description_tjk: 'Картриҷи босифат барои принтерҳои HP LaserJet Pro.' },
        { id: 'p_acc1', category: 'accessories', title: 'Logitech G102 Gaming Mouse', price: 240, condition: 'new', stock: 7, description: 'Точная проводная мышь с RGB-подсветкой и удобной формой.', description_tjk: 'Мушаки дақиқи Logitech бо равшании RGB.' }
      ];
      state.products = starters.map(p => ({
        ...p,
        image: generateProductArt(p.category, p.title),
        createdAt: Date.now()
      }));
      lsSet('products', state.products);
    }

    /* ==================== TOAST & LIGHTBOX ==================== */
    function showToast(msg, type = 'info') {
      const wrap = document.getElementById('toast-wrap');
      const el = document.createElement('div');
      el.className = `toast ${type}`;
      const ico = type === 'success' ? 'check' : type === 'error' ? 'close' : 'bell';
      el.innerHTML = `${iconImg(ico, '#38BDF8', 16)}<span>${escapeHtml(msg)}</span>`;
      wrap.appendChild(el);
      setTimeout(() => { el.remove(); }, 3400);
    }

    function openLightbox(src) {
      if (!src) return;
      document.getElementById('lightbox-img').src = src;
      document.getElementById('lightbox-modal').classList.remove('hidden');
    }
    document.getElementById('lightbox-modal').addEventListener('click', () => {
      document.getElementById('lightbox-modal').classList.add('hidden');
    });

    /* ==================== IMAGE COMPRESSION ==================== */
    function compressImageFile(file, maxW = 860, quality = 0.78) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
            const scale = Math.min(1, maxW / img.width);
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', quality));
          };
          img.onerror = reject;
          img.src = e.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }

    /* ==================== SNOW ANIMATION (NON-BLOCKING GEOMETRIC) ==================== */
    let snowRaf = null;
    let snowFlakes = [];
    function initSnow() {
      const canvas = document.getElementById('snow-canvas');
      const ctx = canvas.getContext('2d');
      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resize();
      window.addEventListener('resize', resize);
      snowFlakes = Array.from({ length: 42 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1.8 + Math.random() * 2.8,
        vy: 0.45 + Math.random() * 0.85,
        vx: -0.3 + Math.random() * 0.6,
        a: 0.25 + Math.random() * 0.45
      }));

      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (state.snow) {
          const col = state.dark ? '224,242,254' : '14,165,233';
          for (const f of snowFlakes) {
            f.y += f.vy;
            f.x += f.vx + Math.sin(f.y * 0.01) * 0.25;
            if (f.y > canvas.height + 6) { f.y = -6; f.x = Math.random() * canvas.width; }
            if (f.x > canvas.width + 6) f.x = -6;
            if (f.x < -6) f.x = canvas.width + 6;
            ctx.fillStyle = `rgba(${col},${f.a})`;
            ctx.fillRect(f.x, f.y, f.r, f.r);
          }
        }
        snowRaf = requestAnimationFrame(tick);
      };
      if (!snowRaf) tick();
    }

    /* ==================== 1. PIXEL-ASSEMBLY LOADING SCREEN ==================== */
    function runPixelLoader(onDone) {
      const screen = document.getElementById('loader-screen');
      const canvas = document.getElementById('loader-canvas');
      const bar = document.getElementById('loader-bar');
      const pctEl = document.getElementById('loader-pct');
      const stageEl = document.getElementById('loader-stage');
      const skipBtn = document.getElementById('loader-skip');
      skipBtn.textContent = t('skip');

      const dpr = Math.min(window.devicePixelRatio || 2, 2);
      const rect = canvas.getBoundingClientRect();
      const cw = Math.max(300, rect.width || 420);
      const ch = Math.max(240, rect.height || 300);
      canvas.width = cw * dpr;
      canvas.height = ch * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);

      // Sample target logo image into crisp pixels
      const logoImg = new Image();
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        screen.classList.add('fade-out');
        setTimeout(() => { screen.classList.add('hidden'); onDone(); }, 420);
      };
      skipBtn.onclick = finish;

      logoImg.onload = () => {
        const off = document.createElement('canvas');
        const sw = 180, sh = 114;
        off.width = sw; off.height = sh;
        const octx = off.getContext('2d');
        octx.drawImage(logoImg, 0, 0, sw, sh);
        const data = octx.getImageData(0, 0, sw, sh).data;
        const particles = [];
        const scale = Math.min((cw * 0.92) / sw, (ch * 0.88) / sh);
        const ox = (cw - sw * scale) / 2;
        const oy = (ch - sh * scale) / 2;

        for (let y = 0; y < sh; y += 3) {
          for (let x = 0; x < sw; x += 3) {
            const idx = (y * sw + x) * 4;
            if (data[idx + 3] > 60) {
              const r = data[idx], g = data[idx + 1], b = data[idx + 2];
              const isCenter = (x > 64 && x < 116 && y > 20 && y < 60);
              const phase = isCenter ? 0 : (y < 82 ? 0.32 : 0.62);
              particles.push({
                tx: ox + x * scale,
                ty: oy + y * scale,
                sx: Math.random() * cw,
                sy: Math.random() * ch,
                col: `rgb(${r},${g},${b})`,
                phase,
                size: Math.max(2.4, scale * 2.55)
              });
            }
          }
        }

        const start = performance.now();
        const duration = 2900;
        const frame = (now) => {
          if (finished) return;
          const p = Math.min(1, (now - start) / duration);
          const pct = Math.round(p * 100);
          bar.style.width = pct + '%';
          pctEl.textContent = pct + '%';
          stageEl.textContent = p < 0.38 ? t('loading1') : (p < 0.72 ? t('loading2') : t('loading3'));

          ctx.clearRect(0, 0, cw, ch);
          for (const pt of particles) {
            const local = Math.max(0, Math.min(1, (p - pt.phase) / 0.38));
            const ease = 1 - Math.pow(1 - local, 3);
            const x = pt.sx + (pt.tx - pt.sx) * ease;
            const y = pt.sy + (pt.ty - pt.sy) * ease;
            ctx.fillStyle = pt.col;
            ctx.fillRect(x, y, pt.size, pt.size);
          }

          if (p >= 1) {
            setTimeout(finish, 300);
          } else {
            requestAnimationFrame(frame);
          }
        };
        requestAnimationFrame(frame);
      };
      logoImg.src = getActiveLogoUrl();
    }

    /* ==================== THEME & LOGO SYNC ==================== */
    function applyThemeAndLogo() {
      document.body.classList.toggle('dark', !!state.dark);
      const logoUrl = getActiveLogoUrl();
      ['auth-logo-img', 'welcome-logo-img', 'header-logo-img'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.src = logoUrl;
      });
      const icColor = state.dark ? '#E2E8F0' : '#0D1E42';
      document.getElementById('btn-theme-toggle').innerHTML = iconImg(state.dark ? 'sun' : 'moon', state.dark ? '#FBBF24' : '#0D1E42', 18);
      document.getElementById('btn-snow-toggle').innerHTML = iconImg('snowflake', state.snow ? '#0EA5E9' : icColor, 18);
      document.getElementById('btn-logout').innerHTML = iconImg('logout', '#DC2626', 18);
      const authTheme = document.getElementById('auth-theme-btn');
      if (authTheme) authTheme.innerHTML = iconImg(state.dark ? 'sun' : 'moon', state.dark ? '#FBBF24' : '#0D1E42', 16);
      const authSnow = document.getElementById('auth-snow-btn');
      if (authSnow) authSnow.innerHTML = iconImg('snowflake', state.snow ? '#0EA5E9' : icColor, 16);

      const unread = state.notifications.filter(n => !n.read && (!n.userId || n.userId === state.user?.id)).length;
      document.getElementById('btn-notif-toggle').innerHTML =
        iconImg('bell', icColor, 18) + (unread > 0 ? `<span class="badge-count">${unread}</span>` : '');

      document.querySelectorAll('.lang-pill button').forEach(b => {
        b.classList.toggle('active', b.dataset.lang === state.lang);
      });
    }

    function setLanguage(lang) {
      state.lang = lang;
      lsSet('lang', lang);
      applyThemeAndLogo();
      updateAuthTexts();
      renderNavs();
      renderCurrentView();
    }

    /* ==================== AUTH & WELCOME ==================== */
    function updateAuthTexts() {
      document.getElementById('tab-register').textContent = t('register');
      document.getElementById('tab-login').textContent = t('login');
      document.getElementById('lbl-fname').textContent = t('fname');
      document.getElementById('lbl-lname').textContent = t('lname');
      document.getElementById('lbl-reg-phone').textContent = t('phone');
      document.getElementById('lbl-reg-pw').textContent = t('password');
      document.getElementById('lbl-reg-pw2').textContent = t('password2');
      document.getElementById('lbl-log-phone').textContent = t('phone');
      document.getElementById('lbl-log-pw').textContent = t('password');
      document.getElementById('btn-register-submit').textContent = t('btnRegister');
      document.getElementById('btn-login-submit').textContent = t('btnLogin');
      document.querySelectorAll('[data-toggle-pw]').forEach(btn => {
        btn.innerHTML = iconImg('eye', state.dark ? '#94A3B8' : '#52627E', 18);
      });
    }

    function initAuth3DTilt() {
      const card = document.getElementById('auth-card');
      const screen = document.getElementById('auth-screen');
      screen.addEventListener('mousemove', (e) => {
        if (window.innerWidth < 768) return;
        const r = card.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        card.style.transform = `rotateY(${dx * 5}deg) rotateX(${-dy * 5}deg)`;
      });
      screen.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }

    function showAuthScreen() {
      document.getElementById('app-shell').classList.add('hidden');
      document.getElementById('welcome-screen').classList.add('hidden');
      document.getElementById('auth-screen').classList.remove('hidden');
      updateAuthTexts();
      applyThemeAndLogo();
    }

    function showWelcomeThenApp(user) {
      document.getElementById('auth-screen').classList.add('hidden');
      const ws = document.getElementById('welcome-screen');
      ws.classList.remove('hidden');
      const fullName = `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.displayName;
      document.getElementById('welcome-title').textContent = `${t('welcomeTitle')}, ${fullName}!`;
      document.getElementById('welcome-sub').textContent = t('welcomeSub');
      const wb = document.getElementById('welcome-badge');
      if (isAdmin(user)) {
        wb.textContent = isSuperAdmin(user) ? t('roleSuperAdmin') : t('roleAdmin');
        wb.classList.remove('hidden');
      } else {
        wb.classList.add('hidden');
      }
      document.getElementById('welcome-continue-btn').textContent = t('goStore');
      applyThemeAndLogo();
      const enter = () => {
        ws.classList.add('hidden');
        document.getElementById('app-shell').classList.remove('hidden');
        renderNavs();
        renderCurrentView();
      };
      document.getElementById('welcome-continue-btn').onclick = enter;
      setTimeout(() => { if (!ws.classList.contains('hidden')) enter(); }, 2800);
    }

    /* ==================== NAVIGATION ==================== */
    function getNavItems() {
      const items = [
        { id: 'catalog', icon: 'home', label: t('navCatalog') },
        { id: 'cart', icon: 'cart', label: t('navCart'), badge: state.cart.reduce((s, i) => s + i.qty, 0) },
        { id: 'orders', icon: 'orders', label: t('navOrders') },
        { id: 'chat', icon: 'chat', label: t('navChat') },
        { id: 'ai', icon: 'ai', label: t('navAI') }
      ];
      if (isAdmin()) items.push({ id: 'admin', icon: 'admin', label: t('navAdmin') });
      return items;
    }

    function renderNavs() {
      const items = getNavItems();
      const desk = document.getElementById('desktop-nav');
      const mob = document.getElementById('mobile-nav');
      desk.innerHTML = items.map(it => {
        const active = state.tab === it.id;
        const col = active ? (state.dark ? '#38BDF8' : '#1D4ED8') : (state.dark ? '#94A3B8' : '#52627E');
        return `<button class="nav-btn ${active ? 'active' : ''}" data-nav="${it.id}">
          ${iconImg(it.icon, col, 17)}<span>${it.label}</span>
          ${it.badge > 0 ? `<span class="badge-count">${it.badge}</span>` : ''}
        </button>`;
      }).join('');
      mob.innerHTML = items.map(it => {
        const active = state.tab === it.id;
        const col = active ? (state.dark ? '#38BDF8' : '#1D4ED8') : (state.dark ? '#94A3B8' : '#52627E');
        return `<button class="bnav-btn ${active ? 'active' : ''}" data-nav="${it.id}">
          ${iconImg(it.icon, col, 20)}<span>${it.label}</span>
          ${it.badge > 0 ? `<span class="badge-count" style="top:0;right:14%;">${it.badge}</span>` : ''}
        </button>`;
      }).join('');
      document.querySelectorAll('[data-nav]').forEach(btn => {
        btn.onclick = () => {
          state.tab = btn.dataset.nav;
          renderNavs();
          renderCurrentView();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        };
      });
    }

    function updateNavBadges() { renderNavs(); applyThemeAndLogo(); }

    /* ==================== OFFLINE AI FALLBACK ==================== */
    function offlineAIFallback(text, isProductVision) {
      const q = String(text || '').toLowerCase();
      if (isProductVision) {
        return JSON.stringify({
          title: state.lang === 'tjk' ? 'Қисми компютерӣ' : 'Компьютерная комплектующая',
          category: 'accessories',
          description: state.lang === 'tjk'
            ? 'Маҳсулоти санҷидашуда ва омода барои истифода дар PC & LAPTOP. Барои маслиҳат бо админ тамос гиред.'
            : 'Проверенная комплектующая PC & LAPTOP. Подходит для апгрейда и ремонта. Для совместимости напишите админу.'
        });
      }
      const hits = state.products.filter(p => {
        if (q.includes('ssd') || q.includes('диск') || q.includes('медлен') || q.includes('оҳиста')) return p.category === 'ssd' || p.category === 'hdd';
        if (q.includes('озу') || q.includes('ram') || q.includes('памят') || q.includes('хотира')) return p.category === 'ram';
        if (q.includes('ноут') || q.includes('включает') || q.includes('фаъол')) return p.category === 'laptops' || p.category === 'psus';
        if (q.includes('картридж') || q.includes('картриҷ') || q.includes('принт')) return p.category === 'cartridges';
        if (q.includes('проц') || q.includes('cpu')) return p.category === 'cpus';
        if (q.includes('плат')) return p.category === 'motherboards';
        return false;
      }).slice(0, 2);

      const recTag = hits.length ? `\n[RECOMMEND:${hits.map(h => h.id).join(',')}]` : '';
      if (state.lang === 'tjk') {
        return `Барои ташхиси дақиқ: пайвасти барқ, ҳарорат ва хотираи фавриро санҷед. Агар қисм иваз кардан лозим бошад, ин маҳсулотро аз мағозаи мо тавсия медиҳам.${recTag}`;
      }
      return `Рекомендую проверить питание, контакты ОЗУ и температуру процессора. Если требуется замена детали, посмотрите подходящие позиции в нашем магазине.${recTag}`;
    }

    /* ==================== RENDER VIEWS ==================== */
    function renderCurrentView() {
      const root = document.getElementById('main-view');
      if (state.tab === 'catalog') renderCatalog(root);
      else if (state.tab === 'cart') renderCart(root);
      else if (state.tab === 'orders') renderOrders(root);
      else if (state.tab === 'chat') renderChat(root);
      else if (state.tab === 'ai') renderAIView(root);
      else if (state.tab === 'admin' && isAdmin()) renderAdminPanel(root);
      else { state.tab = 'catalog'; renderCatalog(root); }
    }

    /* ---- CATALOG ---- */
    function renderCatalog(root) {
      const filtered = state.products.filter(p => {
        const matchCat = state.selectedCat === 'all' || p.category === state.selectedCat;
        const q = state.searchQuery.trim().toLowerCase();
        const matchQ = !q || p.title.toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      root.innerHTML = `
        <div class="search-row">
          <div class="search-box">
            <span class="search-ico">${iconImg('search', state.dark ? '#94A3B8' : '#52627E', 17)}</span>
            <input class="input" id="cat-search-input" type="text" placeholder="${escapeHtml(t('searchPlaceholder'))}" value="${escapeHtml(state.searchQuery)}" />
          </div>
          ${isAdmin() ? `<button class="btn btn-primary" id="quick-pub-btn">${iconImg('plus', '#FFFFFF', 16)} ${t('adminPublish')}</button>` : ''}
        </div>
        <div class="cat-strip">
          ${CATEGORIES.map(c => {
            const act = state.selectedCat === c.id;
            const col = act ? '#FFFFFF' : (state.dark ? '#38BDF8' : '#1D4ED8');
            return `<button class="cat-pill ${act ? 'active' : ''}" data-cat="${c.id}">
              ${iconImg(c.icon, col, 16)}<span>${catLabel(c.id)}</span>
            </button>`;
          }).join('')}
        </div>
        ${filtered.length === 0 ? `<div class="empty-state glass">${iconImg('search', '#94A3B8', 42)}<p>${t('emptyCatalog')}</p></div>` : `
          <div class="product-grid">
            ${filtered.map(p => `
              <div class="product-card">
                ${isAdmin() ? `<button class="product-del-fab" data-del-prod="${p.id}" title="${t('deleteItem')}">${iconImg('trash', '#DC2626', 14)}</button>` : ''}
                <div class="product-img-wrap" data-open-prod="${p.id}">
                  <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy" />
                </div>
                <div class="product-body">
                  <div class="flex justify-between items-center gap-1" style="flex-wrap:wrap;">
                    <span class="badge" style="font-size:10.5px;">${catLabel(p.category)}</span>
                    <span class="text-xs text-muted">${p.condition === 'used' ? t('condUsed') : t('condNew')}</span>
                  </div>
                  <div class="product-title" data-open-prod="${p.id}">${escapeHtml(p.title)}</div>
                  <div class="product-price">${Number(p.price).toLocaleString()} ${t('currency')}</div>
                  <div class="flex gap-2" style="margin-top:6px;">
                    <button class="btn btn-primary btn-sm w-full" data-add-cart="${p.id}">${iconImg('cart', '#FFFFFF', 14)} ${t('addToCart')}</button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      `;

      document.getElementById('cat-search-input').oninput = (e) => {
        state.searchQuery = e.target.value;
        renderCatalog(root);
        const inp = document.getElementById('cat-search-input');
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      };
      const qp = document.getElementById('quick-pub-btn');
      if (qp) qp.onclick = () => { state.tab = 'admin'; state.adminSubtab = 'publish'; renderNavs(); renderCurrentView(); };

      root.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { state.selectedCat = b.dataset.cat; renderCatalog(root); });
      root.querySelectorAll('[data-open-prod]').forEach(el => el.onclick = () => openProductModal(el.dataset.openProd));
      root.querySelectorAll('[data-add-cart]').forEach(el => el.onclick = () => addToCart(el.dataset.addCart));
      root.querySelectorAll('[data-del-prod]').forEach(el => el.onclick = (e) => { e.stopPropagation(); confirmDeleteProduct(el.dataset.delProd); });
    }

    function addToCart(prodId) {
      const p = state.products.find(x => x.id === prodId);
      if (!p) return;
      const existing = state.cart.find(c => c.id === prodId);
      if (existing) existing.qty += 1;
      else state.cart.push({ id: p.id, title: p.title, price: Number(p.price), image: p.image, qty: 1 });
      lsSet('cart', state.cart);
      updateNavBadges();
      showToast(t('addedToCart'), 'success');
    }

    async function openProductModal(prodId) {
      const p = state.products.find(x => x.id === prodId);
      if (!p) return;
      const modalRoot = document.getElementById('modal-root');
      modalRoot.classList.remove('hidden');
      const desc = state.lang === 'tjk' && p.description_tjk ? p.description_tjk : (p.description || '');
      const cacheKey = `${p.id}_${state.lang}`;
      const cachedAI = state.aiProductCache[cacheKey];

      modalRoot.innerHTML = `
        <div class="modal-backdrop" id="prod-modal-bg">
          <div class="modal-card">
            <div class="flex justify-between items-center" style="margin-bottom:12px;">
              <span class="badge">${catLabel(p.category)}</span>
              <button class="btn btn-icon btn-sm" id="modal-close-btn">${iconImg('close', state.dark ? '#F1F5F9' : '#0D1E42', 16)}</button>
            </div>
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" style="width:100%;max-height:280px;object-fit:cover;border-radius:14px;cursor:zoom-in;" id="modal-prod-img" />
            <h2 style="margin:12px 0 4px;font-size:20px;">${escapeHtml(p.title)}</h2>
            <div class="flex justify-between items-center" style="margin-bottom:10px;">
              <span style="font-size:22px;font-weight:800;color:${state.dark ? '#38BDF8' : '#1D4ED8'};">${Number(p.price).toLocaleString()} ${t('currency')}</span>
              <span class="text-sm text-muted">${p.condition === 'used' ? t('condUsed') : t('condNew')}</span>
            </div>
            <p class="text-sm" style="margin:0 0 10px;line-height:1.5;">${escapeHtml(desc)}</p>
            <div class="ai-box">
              <div class="flex items-center gap-2 font-bold text-sm" style="margin-bottom:6px;color:${state.dark ? '#38BDF8' : '#1D4ED8'};">
                ${iconImg('ai', state.dark ? '#38BDF8' : '#1D4ED8', 16)}<span>${t('aiOverviewTitle')}</span>
              </div>
              <div id="modal-ai-text" class="text-sm" style="line-height:1.5;">
                ${cachedAI ? escapeHtml(cachedAI) : `<span class="flex items-center gap-2 text-muted"><span class="spinner spinner-dark"></span> ${t('aiLoading')}</span>`}
              </div>
            </div>
            <div class="flex gap-2" style="margin-top:16px;flex-wrap:wrap;">
              <button class="btn btn-primary" style="flex:1;" id="modal-add-btn">${iconImg('cart', '#FFFFFF', 16)} ${t('addToCart')}</button>
              <button class="btn" id="modal-ask-btn">${iconImg('chat', state.dark ? '#38BDF8' : '#1D4ED8', 16)} ${t('askAdmin')}</button>
              ${isAdmin() ? `<button class="btn btn-danger" id="modal-del-btn">${iconImg('trash', '#DC2626', 16)}</button>` : ''}
            </div>
          </div>
        </div>
      `;
      document.getElementById('modal-close-btn').onclick = () => modalRoot.classList.add('hidden');
      document.getElementById('prod-modal-bg').onclick = (e) => { if (e.target.id === 'prod-modal-bg') modalRoot.classList.add('hidden'); };
      document.getElementById('modal-prod-img').onclick = () => openLightbox(p.image);
      document.getElementById('modal-add-btn').onclick = () => { addToCart(p.id); modalRoot.classList.add('hidden'); };
      document.getElementById('modal-ask-btn').onclick = () => {
        modalRoot.classList.add('hidden');
        state.tab = 'chat';
        renderNavs();
        renderCurrentView();
      };
      const delBtn = document.getElementById('modal-del-btn');
      if (delBtn) delBtn.onclick = () => { modalRoot.classList.add('hidden'); confirmDeleteProduct(p.id); };

      if (!cachedAI) {
        const res = await callAI(`Give a concise 2-3 sentence helpful buyer overview (key specs, compatibility, best use) for: ${p.title} (${catLabel(p.category)}), price ${p.price} TJS. Description: ${desc}`);
        const clean = (res.text || res).replace(/\[RECOMMEND:[^\]]*\]/g, '').trim();
        state.aiProductCache[cacheKey] = clean;
        lsSet('ai_prod_cache', state.aiProductCache);
        const box = document.getElementById('modal-ai-text');
        if (box) box.textContent = clean;
      }
    }

    function confirmDeleteProduct(prodId) {
      const modalRoot = document.getElementById('modal-root');
      modalRoot.classList.remove('hidden');
      modalRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:400px;text-align:center;">
            <h3 style="margin:0 0 8px;">${t('confirmDeleteTitle')}</h3>
            <p class="text-sm text-muted" style="margin:0 0 18px;">${t('confirmDeleteMsg')}</p>
            <div class="flex gap-2 justify-center">
              <button class="btn" id="cdel-cancel">${t('cancel')}</button>
              <button class="btn btn-danger" id="cdel-ok">${iconImg('trash', '#DC2626', 15)} ${t('deleteItem')}</button>
            </div>
          </div>
        </div>
      `;
      document.getElementById('cdel-cancel').onclick = () => modalRoot.classList.add('hidden');
      document.getElementById('cdel-ok').onclick = async () => {
        state.products = state.products.filter(x => x.id !== prodId);
        await lsSet('products', state.products);
        modalRoot.classList.add('hidden');
        renderCurrentView();
        showToast(t('deleteItem'), 'success');
      };
    }

    /* ---- CART & CHECKOUT (ХАМАДОНИ + DUSHANBE CITY + RECEIPT) ---- */
    function renderCart(root) {
      if (state.cart.length === 0) {
        root.innerHTML = `<div class="empty-state glass">
          ${iconImg('cart', '#94A3B8', 48)}
          <h3>${t('cartEmpty')}</h3>
          <button class="btn btn-primary" id="cart-go-cat">${t('goCatalog')}</button>
        </div>`;
        document.getElementById('cart-go-cat').onclick = () => { state.tab = 'catalog'; renderNavs(); renderCurrentView(); };
        return;
      }

      const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
      const cardNum = state.settings.dushanbeCityCard || '+992077380900';

      root.innerHTML = `
        <div class="cart-layout">
          <div class="glass" style="overflow:hidden;">
            <div style="padding:14px 16px;border-bottom:1px solid var(--border);font-weight:800;font-size:16px;">
              ${t('navCart')} (${state.cart.reduce((s, i) => s + i.qty, 0)})
            </div>
            ${state.cart.map(it => `
              <div class="cart-item">
                <img src="${escapeHtml(it.image)}" alt="" />
                <div style="flex:1;min-width:0;">
                  <div class="font-bold text-sm">${escapeHtml(it.title)}</div>
                  <div class="text-sm text-muted">${Number(it.price).toLocaleString()} ${t('currency')}</div>
                </div>
                <div class="qty-ctrl">
                  <button type="button" data-qty-dec="${it.id}">-</button>
                  <span class="font-bold text-sm" style="min-width:18px;text-align:center;">${it.qty}</span>
                  <button type="button" data-qty-inc="${it.id}">+</button>
                </div>
                <button type="button" class="btn btn-icon btn-sm btn-danger" data-cart-rem="${it.id}">${iconImg('trash', '#DC2626', 14)}</button>
              </div>
            `).join('')}
            <div class="flex justify-between items-center" style="padding:14px 16px;background:var(--bg-alt);font-size:18px;font-weight:800;">
              <span>${t('total')}</span>
              <span style="color:${state.dark ? '#38BDF8' : '#1D4ED8'};">${total.toLocaleString()} ${t('currency')}</span>
            </div>
          </div>

          <div class="glass" style="padding:16px;">
            <h3 style="margin:0 0 12px;font-size:17px;">${t('checkoutTitle')}</h3>
            <div class="flex-col gap-3">
              <div>
                <label class="label">${t('district')}</label>
                <select class="select" disabled>
                  <option selected>${t('districtVal')}</option>
                </select>
              </div>
              <div>
                <label class="label">${t('street')}</label>
                <input class="input" id="chk-street" type="text" placeholder="${escapeHtml(t('streetPh'))}" value="${escapeHtml(state.checkout.street)}" />
              </div>
              <div>
                <label class="label">${t('house')}</label>
                <input class="input" id="chk-house" type="text" placeholder="${escapeHtml(t('housePh'))}" value="${escapeHtml(state.checkout.house)}" />
              </div>
              <div>
                <label class="label">${t('note')}</label>
                <input class="input" id="chk-note" type="text" value="${escapeHtml(state.checkout.note)}" />
              </div>
              <div>
                <label class="label">${t('payMethod')}</label>
                <div class="grid-2">
                  <button type="button" class="btn ${state.checkout.payMethod === 'cash' ? 'btn-primary' : ''}" id="pay-cash-btn">${t('payCash')}</button>
                  <button type="button" class="btn ${state.checkout.payMethod === 'card' ? 'btn-primary' : ''}" id="pay-card-btn">${t('payCard')}</button>
                </div>
              </div>
              ${state.checkout.payMethod === 'card' ? `
                <div class="dcity-card">
                  <div class="text-xs" style="opacity:0.85;">DUSHANBE CITY</div>
                  <div style="font-size:20px;font-weight:800;letter-spacing:1px;margin:6px 0;">${escapeHtml(cardNum)}</div>
                  <button type="button" class="btn btn-sm" id="copy-dcity-btn" style="background:rgba(255,255,255,0.2);color:#FFF;border-color:rgba(255,255,255,0.35);">
                    ${iconImg('copy', '#FFFFFF', 14)} ${t('copyNum')}
                  </button>
                </div>
                <div>
                  <label class="label">${t('uploadReceipt')}</label>
                  <label class="receipt-drop w-full" style="display:block;">
                    <input type="file" id="receipt-file-input" accept="image/*" class="hidden" />
                    ${iconImg('upload', '#0EA5E9', 26)}
                    <div class="text-sm font-semibold" style="margin-top:4px;">${t('receiptHint')}</div>
                    ${state.checkout.receiptData ? `<img src="${state.checkout.receiptData}" class="receipt-preview" alt="Receipt" />` : ''}
                  </label>
                </div>
              ` : ''}
              <button type="button" class="btn btn-orange w-full" id="btn-place-order" style="padding:13px;font-size:15px;">
                ${iconImg('check', '#FFFFFF', 18)} ${t('buyBtn')} — ${total.toLocaleString()} ${t('currency')}
              </button>
            </div>
          </div>
        </div>
      `;

      root.querySelectorAll('[data-qty-dec]').forEach(b => b.onclick = () => {
        const it = state.cart.find(x => x.id === b.dataset.qtyDec);
        if (!it) return;
        it.qty -= 1;
        if (it.qty <= 0) state.cart = state.cart.filter(x => x.id !== it.id);
        lsSet('cart', state.cart); updateNavBadges(); renderCart(root);
      });
      root.querySelectorAll('[data-qty-inc]').forEach(b => b.onclick = () => {
        const it = state.cart.find(x => x.id === b.dataset.qtyInc);
        if (it) { it.qty += 1; lsSet('cart', state.cart); updateNavBadges(); renderCart(root); }
      });
      root.querySelectorAll('[data-cart-rem]').forEach(b => b.onclick = () => {
        state.cart = state.cart.filter(x => x.id !== b.dataset.cartRem);
        lsSet('cart', state.cart); updateNavBadges(); renderCart(root);
      });
      document.getElementById('chk-street').oninput = e => state.checkout.street = e.target.value;
      document.getElementById('chk-house').oninput = e => state.checkout.house = e.target.value;
      document.getElementById('chk-note').oninput = e => state.checkout.note = e.target.value;
      document.getElementById('pay-cash-btn').onclick = () => { state.checkout.payMethod = 'cash'; renderCart(root); };
      document.getElementById('pay-card-btn').onclick = () => { state.checkout.payMethod = 'card'; renderCart(root); };
      const copyBtn = document.getElementById('copy-dcity-btn');
      if (copyBtn) copyBtn.onclick = () => {
        const ta = document.createElement('textarea');
        ta.value = cardNum; document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); ta.remove();
        showToast(t('copied'), 'success');
      };
      const rf = document.getElementById('receipt-file-input');
      if (rf) rf.onchange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        state.checkout.receiptData = await compressImageFile(file, 720, 0.72);
        renderCart(root);
      };
      document.getElementById('btn-place-order').onclick = placeOrder;
    }

    async function placeOrder() {
      const street = state.checkout.street.trim();
      const house = state.checkout.house.trim();
      if (!street || !house) { showToast(t('addrReq'), 'error'); return; }
      if (state.checkout.payMethod === 'card' && !state.checkout.receiptData) { showToast(t('receiptReq'), 'error'); return; }

      const orderId = 'ORD-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
      const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
      const order = {
        id: orderId,
        buyerId: state.user.id,
        buyerName: `${state.user.firstName || ''} ${state.user.lastName || ''}`.trim() || state.user.displayName,
        buyerPhone: state.user.phone,
        district: t('districtVal'),
        street,
        house,
        note: state.checkout.note.trim(),
        payMethod: state.checkout.payMethod,
        receiptImage: state.checkout.receiptData || '',
        items: [...state.cart],
        total,
        status: 'pending',
        pickupCode: '',
        createdAt: Date.now()
      };
      state.orders.unshift(order);
      await lsSet('orders', state.orders);

      // Push Order Card into BOTH Admin chat threads
      for (const adminId of [ADMIN_1, ADMIN_2].filter(a => a.phone).map(a => a.id)) {
        const msg = {
          id: `msg_${Date.now()}_${adminId}_${Math.random().toString(36).slice(2, 6)}`, 
          buyerId: state.user.id,
          buyerName: order.buyerName,
          buyerPhone: order.buyerPhone,
          adminId,
          senderId: state.user.id,
          senderRole: 'user',
          text: `${t('orderCardTitle')} ${order.id}: ${order.items.map(i => `${i.title} x${i.qty}`).join(', ')} | ${order.total} ${t('currency')} | ${order.district}, ${order.street}, ${order.house}`,
          image: order.receiptImage || '',
          orderId: order.id,
          createdAt: Date.now()
        };
        state.messages.push(msg);
      }
      await lsSet('messages', state.messages);

      // Clear cart
      state.cart = [];
      state.checkout.receiptData = '';
      lsSet('cart', state.cart);
      updateNavBadges();
      showToast(t('orderPlaced'), 'success');
      state.tab = 'orders';
      renderNavs();
      renderCurrentView();
    }

    /* ---- ORDERS ---- */
    function renderOrders(root) {
      const list = isAdmin() ? state.orders : state.orders.filter(o => o.buyerId === state.user.id);
      if (list.length === 0) {
        root.innerHTML = `<div class="empty-state glass">${iconImg('orders', '#94A3B8', 46)}<p>${t('ordersEmpty')}</p></div>`;
        return;
      }
      root.innerHTML = `<h2 style="margin:0 0 14px;font-size:20px;">${t('navOrders')}</h2>` + list.map(o => renderOrderCardHtml(o, isAdmin())).join('');
      bindOrderActionButtons(root);
    }

    function renderOrderCardHtml(o, showAdminBtns) {
      const stBadge = o.status === 'delivered'
        ? `<span class="badge badge-success">${t('statusDelivered')}</span>`
        : o.status === 'accepted'
          ? `<span class="badge">${t('statusAccepted')}</span>`
          : `<span class="badge badge-orange">${t('statusPending')}</span>`;
      return `
        <div class="order-card">
          <div class="flex justify-between items-center gap-2" style="flex-wrap:wrap;margin-bottom:8px;">
            <div class="font-bold">${escapeHtml(o.id)} — ${escapeHtml(o.buyerName)}</div>
            ${stBadge}
          </div>
          <div class="text-sm text-muted" style="margin-bottom:6px;">
            ${iconImg('phone', '#0EA5E9', 13)} ${escapeHtml(o.buyerPhone)} |
            ${escapeHtml(o.district)}, ${escapeHtml(o.street)}, ${escapeHtml(o.house)}
          </div>
          <div class="text-sm" style="margin-bottom:8px;">
            ${o.items.map(i => `<div>- ${escapeHtml(i.title)} x${i.qty} (${(i.price * i.qty).toLocaleString()} ${t('currency')})</div>`).join('')}
          </div>
          <div class="flex justify-between items-center gap-2" style="flex-wrap:wrap;">
            <div class="font-bold" style="font-size:16px;">${t('total')}: ${Number(o.total).toLocaleString()} ${t('currency')} (${o.payMethod === 'card' ? t('payCard') : t('payCash')})</div>
            ${o.pickupCode ? `<div class="pickup-code-box">${t('pickupCode')}: ${escapeHtml(o.pickupCode)}</div>` : ''}
          </div>
          ${o.receiptImage ? `<div style="margin-top:10px;"><img src="${escapeHtml(o.receiptImage)}" class="msg-media" data-zoom="${escapeHtml(o.receiptImage)}" style="max-height:140px;" alt="Receipt" /></div>` : ''}
          ${showAdminBtns ? `
            <div class="flex gap-2" style="margin-top:12px;">
              ${o.status === 'pending' ? `<button class="btn btn-primary btn-sm" data-accept-order="${escapeHtml(o.id)}">${iconImg('check', '#FFFFFF', 14)} ${t('acceptOrder')}</button>` : ''}
              ${o.status !== 'delivered' ? `<button class="btn btn-success btn-sm" data-deliver-order="${escapeHtml(o.id)}">${iconImg('truck', '#FFFFFF', 14)} ${t('markDelivered')}</button>` : ''}
            </div>
          ` : ''}
        </div>
      `;
    }

    function bindOrderActionButtons(root) {
      root.querySelectorAll('[data-zoom]').forEach(el => el.onclick = () => openLightbox(el.dataset.zoom));
      root.querySelectorAll('[data-accept-order]').forEach(btn => btn.onclick = async () => {
        const o = state.orders.find(x => x.id === btn.dataset.acceptOrder);
        if (!o) return;
        o.status = 'accepted';
        o.pickupCode = 'PCL-' + (1000 + Math.floor(Math.random() * 9000));
        await lsSet('orders', state.orders);
        const notif = {
          id: 'n_' + Date.now(),
          userId: o.buyerId,
          text: `${t('orderAcceptedToast')} ${o.pickupCode} (${o.id})`,
          read: false,
          createdAt: Date.now()
        };
        state.notifications.unshift(notif);
        await lsSet('notifications', state.notifications);
        updateNavBadges();
        showToast(`${t('orderAcceptedToast')} ${o.pickupCode}`, 'success');
        renderCurrentView();
      });
      root.querySelectorAll('[data-deliver-order]').forEach(btn => btn.onclick = async () => {
        const o = state.orders.find(x => x.id === btn.dataset.deliverOrder);
        if (!o) return;
        o.status = 'delivered';
        o.deliveredAt = Date.now();
        await lsSet('orders', state.orders);
        state.cart = [];
        lsSet('cart', state.cart);
        const notif = {
          id: 'n_' + Date.now(),
          userId: o.buyerId,
          text: `${t('statusDelivered')}: ${o.id}`,
          read: false,
          createdAt: Date.now()
        };
        state.notifications.unshift(notif);
        await lsSet('notifications', state.notifications);
        updateNavBadges();
        showToast(t('orderDeliveredToast'), 'success');
        renderCurrentView();
      });
    }

    /* ---- MESSENGER CHAT (2 ADMINS + VISIBLE PHONES + PHOTO/VIDEO) ---- */
    function renderChat(root) {
      const adminList = [ADMIN_1, ADMIN_2].filter(a => a.phone);
      let threads = [];
      let activeBuyerId = state.user.id;
      let activeAdminId = state.selectedAdminChat;

      if (isAdmin()) {
        const buyerMap = new Map();
        state.messages.forEach(m => {
          if (!buyerMap.has(m.buyerId)) buyerMap.set(m.buyerId, { id: m.buyerId, name: m.buyerName, phone: m.buyerPhone });
        });
        threads = Array.from(buyerMap.values());
        if (!state.selectedBuyerThread && threads.length > 0) state.selectedBuyerThread = threads[0].id;
        activeBuyerId = state.selectedBuyerThread;
        activeAdminId = state.user.id;
      }

      const convMsgs = state.messages.filter(m =>
        isAdmin()
          ? (m.buyerId === activeBuyerId && (m.adminId === state.user.id || m.orderId))
          : (m.buyerId === state.user.id && m.adminId === activeAdminId)
      );

      root.innerHTML = `
        <div class="chat-shell">
          <div class="glass chat-sidebar">
            <div style="padding:12px;border-bottom:1px solid var(--border);font-weight:800;font-size:13.5px;">
              ${isAdmin() ? t('buyerDialogs') : t('chatWithAdmin')}
            </div>
            ${!isAdmin() ? adminList.map(a => `
              <div class="chat-contact ${activeAdminId === a.id ? 'active' : ''}" data-pick-admin="${a.id}">
                <div class="avatar-circle">${a.displayName[0]}</div>
                <div style="min-width:0;">
                  <div class="font-bold text-sm">${t('roleAdmin')}, ${escapeHtml(a.displayName)}</div>
                  <div class="text-xs text-muted">${escapeHtml(a.phone)}</div>
                </div>
              </div>
            `).join('') : (threads.length === 0 ? `<div class="p-3 text-sm text-muted" style="padding:14px;">${t('noMessages')}</div>` : threads.map(th => `
              <div class="chat-contact ${activeBuyerId === th.id ? 'active' : ''}" data-pick-buyer="${th.id}">
                <div class="avatar-circle">${(th.name || 'U')[0]}</div>
                <div style="min-width:0;">
                  <div class="font-bold text-sm">${escapeHtml(th.name || 'Buyer')}</div>
                  <div class="text-xs text-muted">${escapeHtml(th.phone || '')}</div>
                </div>
              </div>
            `).join(''))}
          </div>
          <div class="glass chat-main">
            <div class="flex justify-between items-center" style="padding:11px 14px;border-bottom:1px solid var(--border);background:var(--surface-solid);">
              <div>
                <div class="font-bold text-sm">${isAdmin() ? escapeHtml((threads.find(x => x.id === activeBuyerId)?.name) || t('buyerDialogs')) : `${t('roleAdmin')}, ${escapeHtml((adminList.find(a => a.id === activeAdminId) || adminList[0] || ADMIN_1).displayName)}`}</div>
                <div class="text-xs text-muted">${isAdmin() ? escapeHtml((threads.find(x => x.id === activeBuyerId)?.phone) || state.user.phone) : escapeHtml((adminList.find(a => a.id === activeAdminId) || adminList[0] || ADMIN_1).phone)}</div>
              </div>
            </div>
            <div class="chat-messages" id="chat-msg-box">
              ${convMsgs.length === 0 ? `<div class="empty-state">${t('noMessages')}</div>` : convMsgs.map(m => {
                const mine = m.senderId === state.user.id;
                const linkedOrder = m.orderId ? state.orders.find(o => o.id === m.orderId) : null;
                return `<div class="msg-bubble ${mine ? 'msg-mine' : 'msg-other'}">
                  <div>${escapeHtml(m.text)}</div>
                  ${m.image ? `<img src="${escapeHtml(m.image)}" class="msg-media" data-zoom="${escapeHtml(m.image)}" alt="" />` : ''}
                  ${m.videoUrl ? `<video class="msg-video" controls src="${escapeHtml(m.videoUrl)}"></video>` : (m.videoId ? `<video class="msg-video" controls data-vid-id="${escapeHtml(m.videoId)}"></video>` : '')}
                  ${linkedOrder && isAdmin() ? `
                    <div class="flex gap-2" style="margin-top:8px;">
                      ${linkedOrder.status === 'pending' ? `<button class="btn btn-primary btn-sm" data-accept-order="${linkedOrder.id}">${t('acceptOrder')}</button>` : ''}
                      ${linkedOrder.status !== 'delivered' ? `<button class="btn btn-success btn-sm" data-deliver-order="${linkedOrder.id}">${t('markDelivered')}</button>` : ''}
                    </div>
                  ` : ''}
                  <div class="text-xs" style="opacity:0.7;margin-top:4px;text-align:right;">${new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                </div>`;
              }).join('')}
            </div>
            <div class="chat-input-bar">
              <label class="btn btn-icon btn-sm" title="${t('photo')}">
                <input type="file" accept="image/*" id="chat-photo-in" class="hidden" />
                ${iconImg('camera', '#0EA5E9', 18)}
              </label>
              <label class="btn btn-icon btn-sm" title="${t('video')}">
                <input type="file" accept="video/*" id="chat-video-in" class="hidden" />
                ${iconImg('video', '#1D4ED8', 18)}
              </label>
              <input class="input" id="chat-text-in" type="text" placeholder="${escapeHtml(t('msgPlaceholder'))}" style="flex:1;" />
              <button class="btn btn-primary btn-icon" id="chat-send-btn">${iconImg('send', '#FFFFFF', 18)}</button>
            </div>
          </div>
        </div>
      `;

      // Load local video blobs
      root.querySelectorAll('[data-vid-id]').forEach(async (v) => {
        const url = await loadVideoUrl(v.dataset.vidId);
        if (url) v.src = url;
      });
      bindOrderActionButtons(root);
      root.querySelectorAll('[data-pick-admin]').forEach(el => el.onclick = () => { state.selectedAdminChat = el.dataset.pickAdmin; renderChat(root); });
      root.querySelectorAll('[data-pick-buyer]').forEach(el => el.onclick = () => { state.selectedBuyerThread = el.dataset.pickBuyer; renderChat(root); });

      const sendMsg = async (extra = {}) => {
        const inp = document.getElementById('chat-text-in');
        const txt = (inp?.value || '').trim() || String(extra.text || '');
        if (!txt && !extra.image && !extra.videoId && !extra.videoUrl) return;
        const targetBuyer = isAdmin() ? activeBuyerId : state.user.id;
        if (!targetBuyer) return;
        const buyerObj = threads.find(x => x.id === targetBuyer) || { name: state.user.firstName, phone: state.user.phone };
        const msg = {
          id: 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
          buyerId: targetBuyer,
          buyerName: isAdmin() ? buyerObj.name : (`${state.user.firstName || ''} ${state.user.lastName || ''}`.trim() || state.user.displayName),
          buyerPhone: isAdmin() ? buyerObj.phone : state.user.phone,
          adminId: isAdmin() ? state.user.id : activeAdminId,
          senderId: state.user.id,
          senderRole: isAdmin() ? 'admin' : 'user',
          text: txt,
          image: extra.image || '',
          videoId: extra.videoId || '',
          videoUrl: extra.videoUrl || '',
          createdAt: Date.now()
        };
        state.messages.push(msg);
        await lsSet('messages', state.messages);
        renderChat(root);
      };

      document.getElementById('chat-send-btn').onclick = () => sendMsg();
      document.getElementById('chat-text-in').onkeydown = (e) => { if (e.key === 'Enter') sendMsg(); };
      document.getElementById('chat-photo-in').onchange = async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        const data = await compressImageFile(f, 800, 0.74);
        await sendMsg({ image: data });
      };
      document.getElementById('chat-video-in').onchange = async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        if (f.size > 20 * 1024 * 1024) { showToast(t('videoLarge'), 'error'); return; }
        try {
          const targetBuyer = isAdmin() ? activeBuyerId : state.user.id;
          const targetAdmin = isAdmin() ? state.user.id : activeAdminId;
          const form = new FormData();
          form.append('file', f);
          form.append('buyerId', targetBuyer);
          form.append('adminId', targetAdmin);
          const uploaded = await apiRequest('/api/media', { method: 'POST', body: form });
          await sendMsg({ videoUrl: uploaded.url, text: t('videoAttached') });
        } catch (error) { showToast(error.message, 'error'); }
        e.target.value = '';
      };

      const box = document.getElementById('chat-msg-box');
      if (box) box.scrollTop = box.scrollHeight;
    }

    /* ---- AI REPAIR & SALES ASSISTANT ---- */
    function renderAIView(root) {
      if (state.aiChat.length === 0) {
        state.aiChat.push({ role: 'assistant', text: t('aiGreeting'), createdAt: Date.now() });
      }
      root.innerHTML = `
        <div class="glass" style="display:flex;flex-direction:column;height:calc(100vh - var(--nav-h) - 82px);min-height:460px;overflow:hidden;">
          <div class="flex items-center gap-2" style="padding:12px 16px;border-bottom:1px solid var(--border);background:var(--surface-solid);">
            ${iconImg('ai', '#0EA5E9', 22)}
            <div>
              <div class="font-bold text-sm">${t('navAI')}</div>
              <div class="text-xs text-muted">PC &amp; LAPTOP</div>
            </div>
          </div>
          <div class="chat-messages" id="ai-msg-box">
            <div class="chip-row">
              ${['aiChip1', 'aiChip2', 'aiChip3', 'aiChip4'].map(k => `<button class="chip-btn" data-ai-chip="${escapeHtml(t(k))}">${iconImg('wrench', '#0EA5E9', 13)} ${t(k)}</button>`).join('')}
            </div>
            ${state.aiChat.map(m => {
              const recMatch = (m.text || '').match(/\[RECOMMEND:([^\]]+)\]/);
              const cleanText = (m.text || '').replace(/\[RECOMMEND:[^\]]*\]/g, '').trim();
              const recIds = recMatch ? recMatch[1].split(',').map(x => x.trim()) : [];
              const recProds = recIds.map(id => state.products.find(p => p.id === id)).filter(Boolean);
              return `<div class="msg-bubble ${m.role === 'user' ? 'msg-mine' : 'msg-other'}">
                <div style="white-space:pre-line;">${escapeHtml(cleanText)}</div>
                ${m.image ? `<img src="${escapeHtml(m.image)}" class="msg-media" data-zoom="${escapeHtml(m.image)}" alt="" />` : ''}
                ${recProds.length > 0 ? `<div class="ai-rec-grid">
                  ${recProds.map(p => `<div class="ai-rec-card">
                    <img src="${escapeHtml(p.image)}" alt="" />
                    <div class="font-bold text-xs">${escapeHtml(p.title)}</div>
                    <div class="font-bold text-sm" style="color:var(--royal);">${Number(p.price).toLocaleString()} ${t('currency')}</div>
                    <button class="btn btn-primary btn-sm" data-add-cart="${p.id}">${t('addToCart')}</button>
                  </div>`).join('')}
                </div>` : ''}
              </div>`;
            }).join('')}
          </div>
          <div class="chat-input-bar">
            <label class="btn btn-icon btn-sm" title="${t('photo')}">
              <input type="file" accept="image/*" id="ai-photo-in" class="hidden" />
              ${iconImg('camera', state.aiPendingPhoto ? '#F97316' : '#0EA5E9', 18)}
            </label>
            <input class="input" id="ai-text-in" type="text" placeholder="${escapeHtml(t('aiPlaceholder'))}" style="flex:1;" />
            <button class="btn btn-primary btn-icon" id="ai-send-btn">${iconImg('send', '#FFFFFF', 18)}</button>
          </div>
        </div>
      `;

      const sendAI = async (preset) => {
        const inp = document.getElementById('ai-text-in');
        const txt = (preset || inp.value || '').trim();
        const photo = state.aiPendingPhoto || '';
        if (!txt && !photo) return;
        state.aiChat.push({ role: 'user', text: txt, image: photo, createdAt: Date.now() });
        state.aiPendingPhoto = '';
        if (inp) inp.value = '';
        renderAIView(root);
        const replyObj = await callAI(txt || 'Diagnose this PC hardware photo and suggest repair or replacement.', photo || null, false);
        const replyText = replyObj.text || replyObj;
        state.aiChat.push({ role: 'assistant', text: replyText, createdAt: Date.now() });
        lsSet('ai_chat', state.aiChat.slice(-40));
        renderAIView(root);
      };

      document.getElementById('ai-send-btn').onclick = () => sendAI();
      document.getElementById('ai-text-in').onkeydown = (e) => { if (e.key === 'Enter') sendAI(); };
      root.querySelectorAll('[data-ai-chip]').forEach(b => b.onclick = () => sendAI(b.dataset.aiChip));
      root.querySelectorAll('[data-add-cart]').forEach(b => b.onclick = () => addToCart(b.dataset.addCart));
      root.querySelectorAll('[data-zoom]').forEach(el => el.onclick = () => openLightbox(el.dataset.zoom));
      document.getElementById('ai-photo-in').onchange = async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        state.aiPendingPhoto = await compressImageFile(f, 800, 0.76);
        showToast(t('photo'), 'info');
        renderAIView(root);
      };

      const box = document.getElementById('ai-msg-box');
      if (box) box.scrollTop = box.scrollHeight;
    }

    /* ---- ADMIN PANEL (STRICT ROLE SEPARATION) ---- */
    function renderAdminPanel(root) {
      const tabs = [
        { id: 'publish', icon: 'plus', label: t('adminPublish') },
        { id: 'products', icon: 'orders', label: t('adminProducts') },
        { id: 'orders', icon: 'truck', label: t('adminOrders') },
        { id: 'settings', icon: 'settings', label: t('adminSettings') }
      ];
      // ONLY Admin 1 Amirjan can see AI Settings!
      if (isSuperAdmin()) {
        tabs.push({ id: 'ai', icon: 'ai', label: t('adminAI') });
      } else if (state.adminSubtab === 'ai') {
        state.adminSubtab = 'publish';
      }

      root.innerHTML = `
        <div class="subtabs">
          ${tabs.map(tb => {
            const act = state.adminSubtab === tb.id;
            return `<button class="subtab ${act ? 'active' : ''}" data-asub="${tb.id}">${iconImg(tb.icon, act ? '#FFFFFF' : '#1D4ED8', 15)} ${tb.label}</button>`;
          }).join('')}
        </div>
        <div id="admin-subview"></div>
      `;
      root.querySelectorAll('[data-asub]').forEach(b => b.onclick = () => { state.adminSubtab = b.dataset.asub; renderAdminPanel(root); });

      const sub = document.getElementById('admin-subview');
      if (state.adminSubtab === 'publish') renderAdminPublish(sub);
      else if (state.adminSubtab === 'products') renderAdminProducts(sub);
      else if (state.adminSubtab === 'orders') renderAdminOrders(sub);
      else if (state.adminSubtab === 'settings') renderAdminSettings(sub);
      else if (state.adminSubtab === 'ai' && isSuperAdmin()) renderAdminAI(sub);
    }

    function renderAdminPublish(sub) {
      const d = state.publishDraft;
      const det = d.aiDetection;
      const conf = Number(det?.confidence || 0);
      const confColor = conf >= 80 ? '#059669' : (conf >= 50 ? '#D97706' : '#DC2626');
      const runVisionDetect = async () => {
        if (!d.photo) { showToast(t('needPhoto'), 'error'); return; }
        const btn = document.getElementById('pub-ai-fill');
        if (btn) {
          btn.disabled = true;
          btn.innerHTML = `<span class="spinner"></span> ${t('aiLoading')}`;
        }
        const res = await callAI('Identify this PC/laptop/printer part from the photo and return strict JSON.', d.photo, true);
        const raw = res.text || res;
        try {
          const jsonStr = raw.match(/\{[\s\S]*\}/)?.[0] || raw;
          const obj = JSON.parse(jsonStr);
          d.aiDetection = { ...obj, _source: res.source || 'offline', _model: res.model || '' };
          if (obj.title_ru || obj.title) d.title = state.lang === 'tjk' ? (obj.title_tjk || obj.title_ru || obj.title) : (obj.title_ru || obj.title);
          if (obj.title_tjk) d.title_tjk = obj.title_tjk;
          const validCats = ['motherboards', 'cpus', 'psus', 'ssd', 'hdd', 'ram', 'laptops', 'cartridges', 'accessories'];
          let mappedCat = String(obj.category || '').toLowerCase();
          if (mappedCat === 'psu') mappedCat = 'psus';
          if (validCats.includes(mappedCat)) d.category = mappedCat;
          if (obj.condition && ['new', 'used'].includes(obj.condition)) d.condition = obj.condition;
          if (obj.description_ru || obj.description) d.description = state.lang === 'tjk' ? (obj.description_tjk || obj.description_ru || obj.description) : (obj.description_ru || obj.description);
          if (obj.description_tjk) d.description_tjk = obj.description_tjk;
        } catch (_e) {
          d.description = raw;
          d.aiDetection = { confidence: 40, category_reason_ru: 'Не удалось разобрать JSON ответ ИИ.', _source: res.source || 'offline', _model: res.model || '' };
        }
        renderAdminPublish(sub);
      };

      sub.innerHTML = `
        <div class="glass" style="padding:18px;max-width:740px;">
          <h3 style="margin:0 0 14px;">${t('adminPublish')}</h3>
          <div class="flex-col gap-3">
            <label class="receipt-drop">
              <input type="file" accept="image/*" id="pub-photo-in" class="hidden" />
              ${iconImg('camera', '#0EA5E9', 26)}
              <div class="text-sm font-semibold" style="margin-top:4px;">${t('uploadPhoto')}</div>
              ${d.photo ? `<img src="${d.photo}" class="receipt-preview" alt="" />` : ''}
            </label>
            <div class="flex justify-between items-center gap-2" style="flex-wrap:wrap;">
              <label class="flex items-center gap-2 text-xs font-semibold text-muted">
                <input type="checkbox" id="pub-auto-detect" ${d.autoDetect ? 'checked' : ''} /> ${t('aiAutoDetectLbl')}
              </label>
              <button type="button" class="btn btn-orange" id="pub-ai-fill">${iconImg('ai', '#FFFFFF', 16)} ${t('aiDetectBtn')}</button>
            </div>
            ${det ? `
              <div class="ai-status-card ${det._source === 'offline' ? 'warn' : 'ok'}">
                <div class="flex justify-between items-center gap-2" style="flex-wrap:wrap;">
                  <div class="flex items-center gap-2 font-bold">
                    ${iconImg(det._source === 'offline' ? 'bell' : 'check', det._source === 'offline' ? '#D97706' : '#059669', 16)}
                    <span>${t('aiDetectSummary')}</span>
                  </div>
                  <span class="badge ${det._source === 'offline' ? 'badge-orange' : 'badge-success'}">
                    ${det._source === 'offline' ? t('aiOfflineBadge') : `${det._source.toUpperCase()} / ${escapeHtml(det._model)}`}
                  </span>
                </div>
                <div style="margin-top:8px;">
                  <div class="flex justify-between text-xs font-bold">
                    <span>${t('aiConfidence')}</span>
                    <span style="color:${confColor};">${conf}%</span>
                  </div>
                  <div class="conf-bar-wrap"><div class="conf-bar-fill" style="width:${Math.max(8, conf)}%;background:${confColor};"></div></div>
                </div>
                <div class="flex gap-2" style="flex-wrap:wrap;margin-top:6px;">
                  ${det.brand ? `<span class="badge">${escapeHtml(det.brand)}</span>` : ''}
                  ${det.model ? `<span class="badge">${escapeHtml(det.model)}</span>` : ''}
                  <span class="badge badge-success">${catLabel(d.category === 'auto' ? 'accessories' : d.category)}</span>
                </div>
                ${(det.category_reason_ru || det.category_reason_tjk) ? `<div class="text-xs text-muted" style="margin-top:6px;">${escapeHtml(state.lang === 'tjk' ? (det.category_reason_tjk || det.category_reason_ru) : (det.category_reason_ru || det.category_reason_tjk))}</div>` : ''}
                ${Array.isArray(det.key_specs_ru) && det.key_specs_ru.length ? `<ul class="spec-list">${(state.lang === 'tjk' && Array.isArray(det.key_specs_tjk) && det.key_specs_tjk.length ? det.key_specs_tjk : det.key_specs_ru).map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ul>` : ''}
              </div>
            ` : ''}
            <div class="grid-2">
              <div>
                <label class="label">${t('titlePh')}</label>
                <input class="input" id="pub-title" type="text" value="${escapeHtml(d.title)}" />
              </div>
              <div>
                <label class="label">${t('priceLbl')}</label>
                <input class="input" id="pub-price" type="number" value="${escapeHtml(d.price)}" />
              </div>
            </div>
            <div class="grid-2">
              <div>
                <label class="label">${t('condLbl')}</label>
                <select class="select" id="pub-cond">
                  <option value="new" ${d.condition === 'new' ? 'selected' : ''}>${t('condNew')}</option>
                  <option value="used" ${d.condition === 'used' ? 'selected' : ''}>${t('condUsed')}</option>
                </select>
              </div>
              <div>
                <label class="label">${t('navCatalog')}</label>
                <select class="select" id="pub-cat">
                  <option value="auto" ${d.category === 'auto' ? 'selected' : ''}>${t('catAuto')}</option>
                  ${CATEGORIES.filter(c => c.id !== 'all').map(c => `<option value="${c.id}" ${d.category === c.id ? 'selected' : ''}>${catLabel(c.id)}</option>`).join('')}
                </select>
              </div>
            </div>
            <div>
              <label class="label">${t('descLbl')}</label>
              <textarea class="textarea" id="pub-desc">${escapeHtml(d.description)}</textarea>
            </div>
            <button type="button" class="btn btn-primary" id="pub-submit-btn">${iconImg('upload', '#FFFFFF', 16)} ${t('publishBtn')}</button>
          </div>
        </div>
      `;
      document.getElementById('pub-title').oninput = e => d.title = e.target.value;
      document.getElementById('pub-price').oninput = e => d.price = e.target.value;
      document.getElementById('pub-cond').onchange = e => d.condition = e.target.value;
      document.getElementById('pub-cat').onchange = e => d.category = e.target.value;
      document.getElementById('pub-desc').oninput = e => d.description = e.target.value;
      document.getElementById('pub-auto-detect').onchange = e => d.autoDetect = e.target.checked;
      document.getElementById('pub-photo-in').onchange = async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        d.photo = await compressImageFile(f, 1024, 0.80);
        if (d.autoDetect) await runVisionDetect();
        else renderAdminPublish(sub);
      };
      document.getElementById('pub-ai-fill').onclick = runVisionDetect;
      document.getElementById('pub-submit-btn').onclick = async () => {
        if (!d.price || Number(d.price) <= 0) { showToast(t('needPrice'), 'error'); return; }
        const finalCat = d.category === 'auto' ? 'accessories' : d.category;
        const prod = {
          id: 'p_' + Date.now(),
          title: d.title.trim() || catLabel(finalCat),
          price: Number(d.price),
          condition: d.condition,
          stock: Number(d.stock) || 1,
          category: finalCat,
          description: d.description.trim(),
          description_tjk: (d.description_tjk || '').trim(),
          image: d.photo || generateProductArt(finalCat, d.title.trim() || catLabel(finalCat)),
          createdAt: Date.now()
        };
        state.products.unshift(prod);
        await lsSet('products', state.products);
        state.publishDraft = { photo: '', title: '', title_tjk: '', price: '', condition: 'new', stock: '1', category: 'auto', description: '', description_tjk: '', autoDetect: d.autoDetect, aiDetection: null };
        showToast(t('publishedToast'), 'success');
        state.adminSubtab = 'products';
        renderAdminPanel(document.getElementById('main-view'));
      };
    }

    function renderAdminProducts(sub) {
      sub.innerHTML = `
        <div class="product-grid">
          ${state.products.map(p => `
            <div class="product-card">
              <div class="product-img-wrap"><img src="${escapeHtml(p.image)}" alt="" /></div>
              <div class="product-body">
                <span class="badge">${catLabel(p.category)}</span>
                <div class="product-title">${escapeHtml(p.title)}</div>
                <div class="product-price">${Number(p.price).toLocaleString()} ${t('currency')}</div>
                <button class="btn btn-danger btn-sm" data-del-p="${p.id}">${iconImg('trash', '#DC2626', 14)} ${t('deleteItem')}</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      sub.querySelectorAll('[data-del-p]').forEach(b => b.onclick = () => confirmDeleteProduct(b.dataset.delP));
    }

    function renderAdminOrders(sub) {
      const list = state.orders.filter(o => state.orderFilter === 'all' || o.status === state.orderFilter);
      sub.innerHTML = `
        <div class="chip-row">
          ${[['all', t('filterAll')], ['pending', t('filterPending')], ['accepted', t('filterAccepted')], ['delivered', t('filterDelivered')]].map(([id, lbl]) => `
            <button class="cat-pill ${state.orderFilter === id ? 'active' : ''}" data-of="${id}">${lbl}</button>
          `).join('')}
        </div>
        ${list.length === 0 ? `<div class="empty-state glass">${t('ordersEmpty')}</div>` : list.map(o => renderOrderCardHtml(o, true)).join('')}
      `;
      sub.querySelectorAll('[data-of]').forEach(b => b.onclick = () => { state.orderFilter = b.dataset.of; renderAdminOrders(sub); });
      bindOrderActionButtons(sub);
    }

    function renderAdminSettings(sub) {
      sub.innerHTML = `
        <div class="glass" style="padding:18px;max-width:600px;">
          <h3 style="margin:0 0 14px;">${t('adminSettings')}</h3>
          <div class="flex-col gap-3">
            <div>
              <label class="label">${t('siteCardLbl')}</label>
              <input class="input" id="set-card" type="text" value="${escapeHtml(state.settings.dushanbeCityCard)}" />
            </div>
            <div>
              <label class="label">${t('siteTitleLbl')}</label>
              <input class="input" id="set-title" type="text" value="${escapeHtml(state.settings.storeTitle)}" />
            </div>
            <div>
              <label class="label">${t('siteSubLbl')}</label>
              <input class="input" id="set-sub" type="text" value="${escapeHtml(state.settings.storeSubtitle)}" />
            </div>
            <div>
              <label class="label">${t('siteLogoLbl')}</label>
              <input class="input" id="set-logo-file" type="file" accept="image/*" />
            </div>
            <label class="flex items-center gap-2 text-sm font-semibold">
              <input type="checkbox" id="set-snow" ${state.settings.snowDefault ? 'checked' : ''} /> ${t('snowDefaultLbl')}
            </label>
            <button class="btn btn-primary" id="set-save-btn">${iconImg('check', '#FFFFFF', 16)} ${t('save')}</button>
          </div>
        </div>
      `;
      document.getElementById('set-logo-file').onchange = async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        state.settings.customLogo = await compressImageFile(f, 520, 0.85);
        applyThemeAndLogo();
      };
      document.getElementById('set-save-btn').onclick = async () => {
        state.settings.dushanbeCityCard = document.getElementById('set-card').value.trim() || '+992077380900';
        state.settings.storeTitle = document.getElementById('set-title').value.trim() || 'PC & LAPTOP';
        state.settings.storeSubtitle = document.getElementById('set-sub').value.trim();
        state.settings.snowDefault = document.getElementById('set-snow').checked;
        await lsSet('settings', state.settings);
        applyThemeAndLogo();
        showToast(t('settingsSaved'), 'success');
      };
    }

    function renderAdminAI(sub) {
      if (!isSuperAdmin()) return; // Hard guard
      const cfg = state.aiConfig;
      const currentKey = getCleanApiKey(cfg);
      const detectedProv = detectProviderFromKey(currentKey, cfg.provider);
      const availModels = (Array.isArray(cfg.availableModels) && cfg.availableModels.length > 0)
        ? cfg.availableModels
        : (FALLBACK_MODELS[detectedProv] || FALLBACK_MODELS.gemini);
      const activeModel = getActiveModelId(cfg);

      sub.innerHTML = `
        <div class="glass" style="padding:18px;max-width:720px;">
          <div class="flex justify-between items-center gap-2" style="margin-bottom:14px;flex-wrap:wrap;">
            <h3 style="margin:0;">${t('adminAI')}</h3>
            <span class="ai-active-pill">
              ${iconImg(cfg.verified ? 'check' : 'bell', cfg.verified ? '#059669' : '#D97706', 14)}
              <span>${detectedProv.toUpperCase()}: ${escapeHtml(activeModel)}</span>
            </span>
          </div>
          <div class="flex-col gap-3">
            <label class="flex items-center gap-2 text-sm font-semibold">
              <input type="checkbox" id="ai-enabled" ${cfg.enabled ? 'checked' : ''} /> ${t('aiEnabledLbl')}
            </label>
            <div>
              <label class="label">${t('aiProviderLbl')}</label>
              <select class="select" id="ai-prov">
                <option value="auto" ${cfg.provider === 'auto' ? 'selected' : ''}>${t('aiProvAuto')}</option>
                <option value="gemini" ${cfg.provider === 'gemini' ? 'selected' : ''}>${t('aiProvGemini')}</option>
                <option value="openai" ${cfg.provider === 'openai' ? 'selected' : ''}>${t('aiProvOpenAI')}</option>
              </select>
            </div>
            <div>
              <label class="label">${t('aiKeyLbl')}</label>
              <div class="flex gap-2">
                <div class="pw-wrap" style="flex:1;">
                  <input class="input" id="ai-key" type="password" placeholder="AIza... / sk-..." value="${escapeHtml(currentKey)}" />
                  <button type="button" class="pw-toggle" id="ai-key-eye">${iconImg('eye', '#52627E', 17)}</button>
                </div>
                <button type="button" class="btn btn-primary" id="ai-verify-btn">${iconImg('check', '#FFFFFF', 15)} ${t('aiVerifyBtn')}</button>
              </div>
              <div class="text-xs text-muted" style="margin-top:5px;">${t('aiKeyHint')}</div>
            </div>

            <div id="ai-status-box" class="ai-status-card ${cfg.verified ? 'ok' : (cfg.lastError ? 'err' : 'warn')}">
              <div class="flex items-center gap-2 font-bold">
                ${iconImg(cfg.verified ? 'check' : (cfg.lastError ? 'close' : 'bell'), cfg.verified ? '#059669' : (cfg.lastError ? '#DC2626' : '#D97706'), 16)}
                <span>${cfg.verified ? t('aiVerifiedOk') : (cfg.lastError ? t('aiVerifyErr') : t('aiNotChecked'))}</span>
              </div>
              ${cfg.verified ? `<div class="text-xs text-muted" style="margin-top:4px;">${detectedProv.toUpperCase()} • ${escapeHtml(activeModel)} • ${cfg.lastLatencyMs || 0} ms • ${availModels.length} моделей</div>` : ''}
              ${cfg.lastTestReply ? `<div class="text-xs" style="margin-top:4px;">Ответ теста: <b>${escapeHtml(cfg.lastTestReply)}</b></div>` : ''}
              ${cfg.lastError ? `<div class="text-xs" style="margin-top:4px;color:#DC2626;">${escapeHtml(cfg.lastError)}</div>` : ''}
            </div>

            <div class="grid-2">
              <div>
                <label class="label">${t('aiModelLbl')}</label>
                <select class="select" id="ai-model">
                  ${availModels.map(m => `<option value="${escapeHtml(m.id)}" ${m.id === activeModel ? 'selected' : ''}>${escapeHtml(m.id)}${m.recommended ? ' [Recommended]' : ''}${m.fast ? ' [Fast]' : ''}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="label">${t('aiCustomModelLbl')}</label>
                <div class="flex gap-2">
                  <input class="input" id="ai-custom-model" type="text" placeholder="gemini-2.5-flash" value="${escapeHtml(cfg.customModel || '')}" />
                  <button type="button" class="btn btn-sm" id="ai-verify-model-btn">${t('aiVerifyModelBtn')}</button>
                </div>
              </div>
            </div>

            <div>
              <label class="label">${t('aiTempLbl')}: <span id="ai-temp-val">${Number(cfg.temperature ?? 0.25).toFixed(2)}</span></label>
              <input type="range" id="ai-temp" min="0" max="1" step="0.05" value="${Number(cfg.temperature ?? 0.25)}" style="width:100%;" />
            </div>

            <div>
              <label class="label">${t('aiPromptLbl')}</label>
              <textarea class="textarea" id="ai-prompt">${escapeHtml(cfg.systemPrompt || '')}</textarea>
            </div>

            <div class="flex gap-2" style="flex-wrap:wrap;">
              <input class="input" id="ai-test-prompt" type="text" placeholder="${escapeHtml(t('aiTestInputPh'))}" style="flex:1;min-width:180px;" />
              <button type="button" class="btn" id="ai-test-btn">${iconImg('ai', '#0EA5E9', 16)} ${t('aiTestBtn')}</button>
            </div>
            <div id="ai-test-out" class="text-xs text-muted hidden" style="padding:8px 10px;background:var(--bg-alt);border-radius:10px;"></div>

            <button type="button" class="btn btn-primary" id="ai-save-btn" style="padding:12px;">${iconImg('check', '#FFFFFF', 16)} ${t('aiSaveAll')}</button>
          </div>
        </div>
      `;

      const eyeBtn = document.getElementById('ai-key-eye');
      eyeBtn.onclick = () => {
        const inp = document.getElementById('ai-key');
        inp.type = inp.type === 'password' ? 'text' : 'password';
      };
      document.getElementById('ai-temp').oninput = (e) => {
        document.getElementById('ai-temp-val').textContent = Number(e.target.value).toFixed(2);
      };

      const doVerify = async (modelOverride = '') => {
        const btn = document.getElementById('ai-verify-btn');
        const keyVal = document.getElementById('ai-key').value.replace(/\s+/g, '').trim();
        const provVal = document.getElementById('ai-prov').value;
        btn.disabled = true;
        btn.innerHTML = `<span class="spinner"></span> ...`;
        const res = await verifyAndFetchModels(keyVal, provVal, modelOverride);
        cfg.provider = provVal;
        cfg.apiKey = keyVal;
        if (res.provider === 'openai') cfg.openaiApiKey = keyVal;
        cfg.verified = !!res.ok;
        cfg.lastCheckedAt = Date.now();
        cfg.lastLatencyMs = res.latencyMs || null;
        cfg.lastTestReply = res.replySnippet || '';
        cfg.lastError = res.ok ? '' : (res.error || 'Unknown error');
        if (Array.isArray(res.models) && res.models.length > 0) cfg.availableModels = res.models;
        if (res.selectedModel) cfg.model = res.selectedModel;
        lsSet('ai_config', cfg);
        showToast(res.ok ? `${t('aiVerifiedOk')} (${res.latencyMs} ms)` : (res.error || t('aiVerifyErr')), res.ok ? 'success' : 'error');
        renderAdminAI(sub);
      };

      document.getElementById('ai-verify-btn').onclick = () => doVerify('');
      document.getElementById('ai-verify-model-btn').onclick = () => {
        const chosen = document.getElementById('ai-custom-model').value.trim() || document.getElementById('ai-model').value;
        doVerify(chosen);
      };
      document.getElementById('ai-save-btn').onclick = async () => {
        const cleanKey = document.getElementById('ai-key').value.replace(/\s+/g, '').trim();
        const chosenModel = document.getElementById('ai-model').value;
        const customModel = document.getElementById('ai-custom-model').value.trim();
        state.aiConfig = {
          ...state.aiConfig,
          enabled: document.getElementById('ai-enabled').checked,
          provider: document.getElementById('ai-prov').value,
          apiKey: cleanKey,
          openaiApiKey: detectProviderFromKey(cleanKey, document.getElementById('ai-prov').value) === 'openai' ? cleanKey : state.aiConfig.openaiApiKey,
          model: chosenModel,
          openaiModel: chosenModel,
          customModel,
          temperature: Number(document.getElementById('ai-temp').value),
          systemPrompt: document.getElementById('ai-prompt').value.trim()
        };
        lsSet('ai_config', state.aiConfig);
        showToast(t('aiSavedToast'), 'success');
        renderAdminAI(sub);
      };
      document.getElementById('ai-test-btn').onclick = async () => {
        const out = document.getElementById('ai-test-out');
        out.classList.remove('hidden');
        out.textContent = t('aiLoading');
        const q = document.getElementById('ai-test-prompt').value.trim() || (state.lang === 'tjk' ? 'Салом, худро муаррифӣ кун.' : 'Привет, коротко представься.');
        const res = await callAI(q);
        out.textContent = `[${(res.source || 'offline').toUpperCase()} / ${res.model || ''}] ${res.text || res}`;
      };
    }

    /* ==================== NOTIFICATIONS MODAL ==================== */
    function openNotifModal() {
      const myNotifs = state.notifications.filter(n => !n.userId || n.userId === state.user?.id);
      myNotifs.forEach(n => n.read = true);
      lsSet('notifications', state.notifications);
      updateNavBadges();
      const modalRoot = document.getElementById('modal-root');
      modalRoot.classList.remove('hidden');
      modalRoot.innerHTML = `
        <div class="modal-backdrop" id="notif-bg">
          <div class="modal-card" style="max-width:460px;">
            <div class="flex justify-between items-center" style="margin-bottom:12px;">
              <h3 style="margin:0;">${t('notifications')}</h3>
              <button class="btn btn-icon btn-sm" id="notif-close">${iconImg('close', state.dark ? '#F1F5F9' : '#0D1E42', 16)}</button>
            </div>
            ${myNotifs.length === 0 ? `<div class="text-sm text-muted">${t('noNotifs')}</div>` : myNotifs.map(n => `
              <div style="padding:10px;border-bottom:1px solid var(--border);" class="text-sm">
                <div>${escapeHtml(n.text)}</div>
                <div class="text-xs text-muted">${new Date(n.createdAt).toLocaleString()}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      document.getElementById('notif-close').onclick = () => modalRoot.classList.add('hidden');
      document.getElementById('notif-bg').onclick = (e) => { if (e.target.id === 'notif-bg') modalRoot.classList.add('hidden'); };
    }

    /* ==================== GLOBAL EVENT WIRING ==================== */
    function wireEvents() {
      // Lang pills
      document.querySelectorAll('.lang-pill button').forEach(btn => {
        btn.onclick = () => setLanguage(btn.dataset.lang);
      });
      // Theme toggles
      const toggleDark = () => { state.dark = !state.dark; lsSet('dark', state.dark); applyThemeAndLogo(); renderNavs(); };
      document.getElementById('btn-theme-toggle').onclick = toggleDark;
      document.getElementById('auth-theme-btn').onclick = toggleDark;
      // Snow toggles
      const toggleSnow = () => { state.snow = !state.snow; lsSet('snow', state.snow); applyThemeAndLogo(); };
      document.getElementById('btn-snow-toggle').onclick = toggleSnow;
      document.getElementById('auth-snow-btn').onclick = toggleSnow;

      document.getElementById('btn-notif-toggle').onclick = openNotifModal;
      document.getElementById('brand-home-btn').onclick = () => { state.tab = 'catalog'; renderNavs(); renderCurrentView(); };
      document.getElementById('btn-logout').onclick = async () => {
        try { await apiRequest('/api/auth/logout', { method: 'POST' }); } catch (_error) {}
        state.user = null;
        remoteReady = false;
        if (serverSyncTimer) clearInterval(serverSyncTimer);
        showAuthScreen();
      };

      // Auth tabs
      document.querySelectorAll('[data-auth-tab]').forEach(tab => {
        tab.onclick = () => {
          document.querySelectorAll('[data-auth-tab]').forEach(x => x.classList.remove('active'));
          tab.classList.add('active');
          const isReg = tab.dataset.authTab === 'register';
          document.getElementById('register-form').classList.toggle('hidden', !isReg);
          document.getElementById('login-form').classList.toggle('hidden', isReg);
          document.getElementById('auth-error').classList.add('hidden');
        };
      });

      // Password eye toggles
      document.querySelectorAll('[data-toggle-pw]').forEach(btn => {
        btn.onclick = () => {
          const inp = document.getElementById(btn.dataset.togglePw);
          inp.type = inp.type === 'password' ? 'text' : 'password';
        };
      });

      // Registration: password hashing and duplicate checks happen on the server.
      document.getElementById('register-form').onsubmit = async (e) => {
        e.preventDefault();
        const err = document.getElementById('auth-error');
        err.classList.add('hidden');
        const fname = document.getElementById('reg-fname').value.trim();
        const lname = document.getElementById('reg-lname').value.trim();
        const phone = normalizePhone(document.getElementById('reg-phone').value);
        const pw = document.getElementById('reg-pw').value;
        const pw2 = document.getElementById('reg-pw2').value;
        if (pw.length < 8) { err.textContent = t('errPwLen'); err.classList.remove('hidden'); return; }
        if (pw !== pw2) { err.textContent = t('errPwMatch'); err.classList.remove('hidden'); return; }
        try {
          const result = await apiRequest('/api/auth/register', { method: 'POST', body: { firstName: fname, lastName: lname, phone, password: pw } });
          state.user = result.user;
          await loadServerData();
          startServerSync();
          showWelcomeThenApp(state.user);
        } catch (error) {
          err.textContent = error.message;
          err.classList.remove('hidden');
        }
      };

      // Login: credentials are verified against PostgreSQL, never localStorage.
      document.getElementById('login-form').onsubmit = async (e) => {
        e.preventDefault();
        const err = document.getElementById('auth-error');
        err.classList.add('hidden');
        const phone = normalizePhone(document.getElementById('log-phone').value);
        const pw = document.getElementById('log-pw').value;
        try {
          const result = await apiRequest('/api/auth/login', { method: 'POST', body: { phone, password: pw } });
          state.user = result.user;
          await loadServerData();
          startServerSync();
          showWelcomeThenApp(state.user);
        } catch (error) {
          err.textContent = error.message || t('errBadLogin');
          err.classList.remove('hidden');
        }
      };
    }

    /* ==================== BOOT ==================== */
    seedStarterProductsIfEmpty();
    applyThemeAndLogo();
    initSnow();
    initAuth3DTilt();
    wireEvents();

    async function bootApp() {
      try {
        const config = await apiRequest('/api/public-config');
        setAdminDirectory(config.admins || []);
      } catch (_error) {}
      try {
        const session = await apiRequest('/api/auth/me');
        state.user = session.user;
        await loadServerData();
        startServerSync();
      } catch (_error) {
        state.user = null;
      }
      runPixelLoader(() => {
        if (state.user) {
          document.getElementById('app-shell').classList.remove('hidden');
          renderNavs();
          renderCurrentView();
        } else {
          showAuthScreen();
        }
      });
    }
    bootApp();
