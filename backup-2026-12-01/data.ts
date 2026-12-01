// All site content lives here. Fill every TODO before publishing:
// `npm run build` refuses to build while `company` still contains "TODO".
export type Lang = 'ro' | 'ru';

export const company = {
  name: 'Technologies',
  legal: 'MG Technologies SRL',
  idno: 'TODO', // 13 digits, from the state registry extract
  phone: '+373 68035704', // e.g. '+373 69 123 456' — also used for tel: and Viber links
  telegram: '', // username without @; empty = hidden
  email: 'info@mgtech.md',
  founder: 'Gheorghe Mirca',
  founded: 2026,
  address: { ro: 'TODO, Chișinău', ru: 'TODO, Кишинёв' },
  hours: { ro: 'Luni-vineri, 9:00-18:00', ru: 'Пн–пт, 9:00-18:00' },
  // 1–2 true sentences about your experience: years, kind of projects. No invented clients.
  bio: { ro: 'TODO', ru: 'TODO' },
};

const nf = { ro: new Intl.NumberFormat('ro-RO', { useGrouping: 'always' }), ru: new Intl.NumberFormat('ru-RU', { useGrouping: 'always' }) };
export const money = (lang: Lang, n: number) => `${nf[lang].format(n)} ${lang === 'ro' ? 'lei' : 'лей'}`;

export const showPrices = false; // pricing section + nav link hidden; flip to true to bring them back

export const maint = { year: 1500, month: 150, domain: 450 };

export const plans = [
  {
    id: 'Start', price: 4500,
    days: { ro: '5-7 zile lucrătoare', ru: '5-7 рабочих дней' },
    fit: { ro: 'Barbershop, service auto, cafenea', ru: 'Барбершоп, автосервис, кафе' },
    items: {
      ro: ['O pagină: despre voi, servicii și prețuri, galerie, hartă și program', 'Butoane Sună, Viber, WhatsApp', 'Se deschide bine pe telefon', 'Legat de Google Maps', '1 limbă · 2 runde de modificări'],
      ru: ['Одна страница: о вас, услуги и цены, галерея, карта и график', 'Кнопки «Позвонить», Viber, WhatsApp', 'Нормально открывается с телефона', 'Привязка к Google Maps', '1 язык · 2 раунда правок'],
    },
  },
  {
    id: 'Business', price: 9500,
    days: { ro: '10-14 zile lucrătoare', ru: '10-14 рабочих дней' },
    fit: { ro: 'Saloane, restaurante, săli de evenimente', ru: 'Салоны, рестораны, банкетные залы' },
    items: {
      ro: ['Până la 6 pagini, în română și rusă', 'Formular de cerere sau programare, direct pe Telegram sau email', 'Profilul Google Business completat și legat de site', 'Statistica vizitelor', 'Vă arăt cum să schimbați singuri prețurile', '3 runde de modificări · 1 lună de suport'],
      ru: ['До 6 страниц, на румынском и русском', 'Форма заявки или записи — прямо в Telegram или на почту', 'Профиль Google Business заполнен и привязан к сайту', 'Статистика посещений', 'Покажу, как самостоятельно менять цены', '3 раунда правок · 1 месяц поддержки'],
    },
  },
  {
    id: 'Premium', price: 18000,
    days: { ro: '3-4 săptămâni', ru: '3-4 недели' },
    fit: { ro: 'Saloane mari, pensiuni, restaurante cu turiști', ru: 'Крупные салоны, гостевые дома, рестораны с туристами' },
    items: {
      ro: ['Tot din Business, în română, rusă și engleză', 'Programare online cu calendar, rezervare camere sau meniu cu comandă', 'Textele le scriem noi', 'Raport lunar 3 luni: vizite, apeluri, cereri', '5 runde de modificări · 3 luni de suport'],
      ru: ['Всё из Business, на румынском, русском и английском', 'Онлайн-запись с календарём, бронирование номеров или меню с заказом', 'Тексты пишем мы', 'Ежемесячный отчёт 3 месяца: посещения, звонки, заявки', '5 раундов правок · 3 месяца поддержки'],
    },
  },
];

const durations = (lang: Lang) => plans.map((p) => `${p.id}: ${p.days[lang]}`).join(', ');

export const t = {
  ro: {
    title: 'MG Technologies: site-uri pentru afaceri locale din Moldova',
    desc: 'Site-uri pentru saloane, service-uri auto, cafenele și pensiuni din Moldova. Schița gratuită înainte de orice plată. Prețuri fixe, contract și factură.',
    otherShort: 'RU',
    nav: { plans: 'Prețuri', how: 'Cum lucrăm', about: 'Despre', faq: 'Întrebări', contact: 'Contact' },
    hero: {
      h1: 'Site-uri pentru afaceri locale din Moldova',
      lead: 'Pentru saloane, service-uri auto, cafenele și pensiuni. Un site care se deschide bine pe telefon, arată serviciile și prețurile și îi face pe oameni să sune.',
      offer: 'Vedeți schița site-ului vostru gratuit, înainte să plătiți ceva.',
      call: 'Sunați',
      viber: 'Scrieți pe Viber',
    },
    mock: {
      name: 'Salon Aurora', tag: 'Manichiură · Coafură · Sprâncene', cta: 'Programare online', call: 'Sună',
      rows: [['Manichiură cu gel-lac', '350 lei'], ['Tuns și coafat', '400 lei'], ['Corecție sprâncene', '200 lei']],
      cap: 'Exemplu de schiță. Pe a voastră o primiți gratuit, în 2 zile lucrătoare.',
    },
    trustH: 'Riscul e la noi, nu la voi',
    trust: [
      ['Schița e gratuită', 'Vedeți pagina principală a site-ului vostru, cu pozele și prețurile voastre, înainte de orice plată. Nu vă place: nu datorați nimic.'],
      ['Contract și factură', 'Lucrăm cu contract, ca MG Technologies SRL. Plata se face doar prin transfer pe contul firmei, cu factură.'],
      ['Totul e al vostru', 'Domeniul se înregistrează pe numele vostru. După plata integrală, site-ul vă aparține.'],
      ['Prețuri fixe', 'Prețul e cel de mai jos și cel din contract. Nu apar costuri noi pe parcurs.'],
    ],
    plansH: 'Trei pachete, prețuri fixe',
    plansLead: 'Plata pentru site e unică. Domeniul și găzduirea pentru primul an sunt incluse.',
    ready: 'Gata în',
    fit: 'Potrivit pentru',
    maint: `Din anul 2: întreținere ${money('ro', maint.year)} pe an (sau ${money('ro', maint.month)} pe lună), adică domeniu, găzduire, copii de siguranță și verificare lunară. Sau plătiți doar domeniul, ${money('ro', maint.domain)} pe an.`,
    howH: 'Cum lucrăm',
    steps: [
      ['Discuție de 20 de minute', 'La telefon sau la voi: ce servicii aveți și ce vă trebuie.'],
      ['Schița gratuită', 'În 2 zile lucrătoare primiți pe Viber un link cu pagina principală, cu pozele și prețurile voastre.'],
      ['Contract și avans', 'Doar dacă schița vă place. Avans 50% (la Premium 40%).'],
      ['Site-ul complet', 'Îl vedeți pe un link de test, pe telefon, și cereți modificări.'],
      ['Lansare', 'Pe domeniul vostru, legat de Google Maps. Restul plății abia acum.'],
    ],
    aboutH: 'Cine face site-urile',
    about: [
      `Mă numesc ${company.founder} și am fondat MG Technologies în ${company.founded}.`,
      company.bio.ro,
      'Vorbiți direct cu mine, de la primul apel până la lansare, fără intermediari.',
    ],
    faqH: 'Întrebări frecvente',
    faq: [
      ['Sunteți o firmă nouă. De ce să am încredere?', `Da, MG Technologies e înființată în ${company.founded} și încă nu avem o listă lungă de clienți. De aceea riscul e la noi: schița e gratuită, avansul îl plătiți doar dacă vă place, iar restul doar când site-ul e gata. Datele firmei sunt mai jos, la contact.`],
      ['Ce se întâmplă dacă nu-mi place schița?', 'Nimic. Nu datorați nimic, iar schița o ștergem.'],
      ['Cât durează?', `${durations('ro')}. Termenul curge de la primirea pozelor și a prețurilor.`],
      ['Cum se plătește?', 'Prin transfer pe contul MG Technologies SRL, cu factură. Avansul (50%, la Premium 40%) după ce acceptați schița și semnăm contractul; restul la lansare.'],
      ['Pot schimba singur prețurile pe site?', 'La Business și Premium vă arăt în 30 de minute cum să schimbați singuri prețurile și pozele. Sau ne scrieți pe Viber și le schimbăm noi.'],
      ['Am deja Instagram. De ce îmi trebuie site?', 'Instagramul e pentru cei care vă urmăresc deja. Pe Google vă caută cei care încă nu vă știu, iar ei văd harta și site-urile, nu postările voastre. Site-ul nu înlocuiește Instagramul, ci aduce oameni noi spre el.'],
    ],
    contactH: 'Contact',
    contactLead: 'Sunați sau scrieți. Răspund personal.',
    l: { phone: 'Telefon', viber: 'Viber', telegram: 'Telegram', email: 'Email', hours: 'Program', address: 'Adresa', company: 'Datele firmei', idno: 'IDNO' },
    foot: 'Site-uri pentru afaceri locale din Moldova.',
  },
  ru: {
    title: 'MG Technologies — сайты для местного бизнеса в Молдове',
    desc: 'Сайты для салонов, автосервисов, кафе и гостевых домов в Молдове. Бесплатный набросок до любой оплаты. Фиксированные цены, договор и счёт-фактура.',
    otherShort: 'RO',
    nav: { plans: 'Цены', how: 'Как работаем', about: 'О нас', faq: 'Вопросы', contact: 'Контакты' },
    hero: {
      h1: 'Сайты для местного бизнеса в Молдове',
      lead: 'Для салонов, автосервисов, кафе и гостевых домов. Сайт, который нормально открывается с телефона, показывает услуги и цены и побуждает людей позвонить.',
      offer: 'Посмотрите набросок своего сайта бесплатно — до любой оплаты.',
      call: 'Позвонить',
      viber: 'Написать в Viber',
    },
    mock: {
      name: 'Салон Аврора', tag: 'Маникюр · Стрижки · Брови', cta: 'Онлайн-запись', call: 'Позвонить',
      rows: [['Маникюр с гель-лаком', '350 лей'], ['Стрижка и укладка', '400 лей'], ['Коррекция бровей', '200 лей']],
      cap: 'Пример наброска. Свой вы получите бесплатно за 2 рабочих дня.',
    },
    trustH: 'Риск на нас, а не на вас',
    trust: [
      ['Набросок бесплатно', 'Вы видите главную страницу своего сайта, с вашими фото и ценами, до любой оплаты. Не понравится — вы ничего не должны.'],
      ['Договор и счёт-фактура', 'Работаем по договору как MG Technologies SRL. Оплата только переводом на счёт компании, со счётом-фактурой.'],
      ['Всё принадлежит вам', 'Домен регистрируется на ваше имя. После полной оплаты сайт полностью ваш.'],
      ['Фиксированные цены', 'Цена — та, что ниже, и та, что в договоре. Новых расходов по ходу работы не появится.'],
    ],
    plansH: 'Три пакета, фиксированные цены',
    plansLead: 'За сайт платите один раз. Домен и хостинг на первый год включены.',
    ready: 'Срок',
    fit: 'Подходит для',
    maint: `Со второго года: обслуживание ${money('ru', maint.year)} в год (или ${money('ru', maint.month)} в месяц) — домен, хостинг, резервные копии и ежемесячная проверка. Или оплачиваете только домен, ${money('ru', maint.domain)} в год.`,
    howH: 'Как мы работаем',
    steps: [
      ['Разговор на 20 минут', 'По телефону или у вас: какие у вас услуги и что нужно.'],
      ['Бесплатный набросок', 'За 2 рабочих дня присылаем в Viber ссылку на главную страницу с вашими фото и ценами.'],
      ['Договор и аванс', 'Только если набросок понравился. Аванс 50% (в Premium 40%).'],
      ['Готовый сайт', 'Смотрите его по тестовой ссылке, с телефона, и просите правки.'],
      ['Запуск', 'На вашем домене, с привязкой к Google Maps. Остаток оплаты — только сейчас.'],
    ],
    aboutH: 'Кто делает сайты',
    about: [
      `Меня зовут ${company.founder}. MG Technologies — моя компания, основана в ${company.founded} году.`,
      company.bio.ru,
      'Вы общаетесь напрямую со мной — от первого звонка до запуска, без посредников.',
    ],
    faqH: 'Частые вопросы',
    faq: [
      ['Вы новая компания. Почему вам можно доверять?', `Да, MG Technologies основана в ${company.founded} году, и длинного списка клиентов у нас пока нет. Поэтому риск на нас: набросок бесплатный, аванс платите, только если он понравился, а остальное — когда сайт готов. Реквизиты компании — ниже, в контактах.`],
      ['Что если набросок не понравится?', 'Ничего. Вы ничего не должны, а набросок мы удалим.'],
      ['Сколько это занимает?', `${durations('ru')}. Срок считается с момента, когда мы получили фото и цены.`],
      ['Как платить?', 'Переводом на счёт MG Technologies SRL, со счётом-фактурой. Аванс (50%, в Premium 40%) — после того как вы приняли набросок и мы подписали договор; остальное — при запуске.'],
      ['Можно ли самостоятельно менять цены на сайте?', 'В пакетах Business и Premium за 30 минут покажу, как самостоятельно менять цены и фото. Или напишите в Viber — поменяем мы.'],
      ['У меня уже есть Instagram. Зачем сайт?', 'Instagram — для тех, кто уже на вас подписан. В Google вас ищут те, кто вас ещё не знает, и они видят карту и сайты, а не ваши посты. Сайт не заменяет Instagram, а приводит к нему новых людей.'],
    ],
    contactH: 'Контакты',
    contactLead: 'Звоните или пишите. Отвечаю лично.',
    l: { phone: 'Телефон', viber: 'Viber', telegram: 'Telegram', email: 'Email', hours: 'Время работы', address: 'Адрес', company: 'Реквизиты', idno: 'IDNO' },
    foot: 'Сайты для местного бизнеса в Молдове.',
  },
};
