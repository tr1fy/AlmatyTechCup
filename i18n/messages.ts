// ---------------------------------------------------------------------------
// Central translation dictionary for Almaty Tech Cup XII — Age of AI.
// Three languages: Kazakh (kk, default), Russian (ru), English (en).
// All UI chrome / section copy lives here. Competition-specific localized
// strings live alongside their structural data in /data/competitions.ts.
// ---------------------------------------------------------------------------

export const LOCALES = ["kk", "ru", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "kk";

/** A value translated into all supported locales. */
export type Localized<T = string> = Record<Locale, T>;

export const LOCALE_LABELS: Record<Locale, { short: string; full: string }> = {
  kk: { short: "KZ", full: "Қазақша" },
  ru: { short: "RU", full: "Русский" },
  en: { short: "EN", full: "English" },
};

export const messages = {
  kk: {
    meta: {
      title: "Almaty Tech Cup XII — Age of AI | Орталық Азиядағы ірі тех-чемпионат",
      description:
        "Almaty Tech Cup XII «Age of AI» — 30 маусым – 1 шілде, Алматы Арена. 3000+ қатысушы, 14 пән, 5 ел. Робототехника, дрондар, аэроғарыш, киберқауіпсіздік және AI бойынша чемпионат.",
    },
    nav: {
      about: "Жоба туралы",
      competitions: "Жарыстар",
      registration: "Тіркелу",
      rules: "Ережелер",
      partners: "Серіктестер",
      gallery: "Галерея",
      contacts: "Байланыс",
    },
    cta: {
      register: "Тіркелу",
      registerNow: "Қазір тіркелу",
      viewCompetitions: "Жарыстарды көру",
      downloadRules: "Ережелерді жүктеу",
      rules: "Ережелер",
      registration: "Тіркелу",
      comingSoon: "Жақында",
      learnMore: "Толығырақ",
      backToTop: "Жоғарыға",
    },
    hero: {
      eyebrow: "XII маусым · Age of AI",
      title: "ALMATY TECH CUP",
      edition: "XII",
      theme: "AGE OF AI",
      dates: "30 маусым – 1 шілде",
      location: "Алматы Арена",
      lead: "Адам капиталы мен STEM болашағын қалыптастыратын Орталық Азиядағы ірі технологиялық чемпионат.",
      countdownLabel: "Чемпионатқа дейін",
      countdownUnits: { days: "күн", hours: "сағат", minutes: "минут", seconds: "секунд" },
    },
    stats: {
      title: "Чемпионат сандармен",
      items: {
        participants: "қатысушы",
        disciplines: "пән",
        guests: "қонақ",
        countries: "ел",
      },
    },
    mission: {
      eyebrow: "Біздің миссиямыз",
      title: "Жастарды STEM-ге тарту арқылы адам капиталын арттыру",
      lead: "Almaty Tech Cup — робототехника, инженерия, дрон технологиялары, аэроғарыш, киберқауіпсіздік, физикалық AI және қолданбалы ғылымды біріктіретін AI және STEM сайыс алаңы. Ол студенттерге заманауи технологиялармен, командалық жұмыспен, инженерлік ойлаумен және AI-шешімдермен нақты тәжірибе береді.",
      values: {
        humanCapital: {
          title: "Адам капиталы",
          text: "Болашақтың мамандарын тәрбиелеп, жас буынның әлеуетін ашамыз.",
        },
        globalStandards: {
          title: "Жаһандық стандарттар",
          text: "Әлемдік деңгейдегі үздік тәжірибелерге сай бағдарламалар мен сайыстар.",
        },
        economicImpact: {
          title: "Экономикалық әсер",
          text: "Жоғары технологиялық секторға қызығушылық пен инвестицияны ынталандыру.",
        },
        innovation: {
          title: "Инновация алаңы",
          text: "Қазақстан мен Орталық Азиядағы ең ірі STEM және робототехника платформасы.",
        },
        catalyst: {
          title: "Өзгеріс катализаторы",
          text: "Аймақтағы технологиялық білім мен сайыстың жыл сайынғы орталығы.",
        },
      },
    },
    learning: {
      eyebrow: "Almaty Tech Cup XII",
      title: "Бұл — AI сайысы",
      goalTitle: "Чемпионаттың мақсаты",
      goalText:
        "Жасанды интеллект, робототехника, киберқауіпсіздік және инженерия саласында жаңа буын мамандарын практикалық сайыстар мен болашаққа бағытталған технологиялық бағыттар арқылы дамыту.",
      envTitle: "Almaty Tech Cup орта қалыптастырады",
      envText:
        "Қатысушылар нақты сайыстар, инженерлік міндеттер, командалық жобалар мен қолданбалы технологиялық тапсырмалар арқылы оқиды.",
    },
    competitions: {
      eyebrow: "Сайысқа негізделген оқыту",
      title: "Жарыс бағыттары",
      lead: "14 пән, бір алаң. Әр бағыт — нақты инженерлік сынақ пен командалық жоба.",
      ageLabel: "Санат",
      formatsLabel: "Форматтар",
      skillsLabel: "Дағдылар",
      additionalTitle: "Қосымша бағыттар",
      additionalLead: "Тізімі толықтырылып жатқан жаңа технологиялық трактар.",
    },
    registration: {
      eyebrow: "Тіркелу",
      title: "Жарыстар мен сілтемелер",
      lead: "Әр бағыт бойынша ереже мен тіркелу сілтемесі. Барлық құжаттар жаңа қойындыда ашылады.",
      colCompetition: "Жарыс",
      colRules: "Ереже",
      colRegistration: "Тіркелу",
      colStatus: "Мәртебе",
      statusOpen: "Ашық",
      statusSoon: "Жақында",
    },
    partners: {
      eyebrow: "Серіктестер мен қолдау",
      title: "Қолдау — табыстың кепілі",
      lead: "Чемпионатты ұйымдастырушылар, технологиялық серіктестер мен халықаралық бағдарламалар.",
    },
    gallery: {
      eyebrow: "Галерея",
      title: "Өткен Tech Cup сәттері",
      lead: "Энергия, командалар, инженерия және жеңістер.",
    },
    footer: {
      tagline: "Орталық Азиядағы ірі STEM және робототехника чемпионаты.",
      quickLinks: "Жылдам сілтемелер",
      competitions: "Жарыстар",
      contactTitle: "Байланыс",
      contactNote: "Ұйымдастыру комитеті — байланыс деректері жақында жарияланады.",
      followUs: "Бізді бақылаңыз",
      rights: "Барлық құқықтар қорғалған.",
      placeholderEmail: "info@almatytechcup.kz",
    },
  },

  ru: {
    meta: {
      title: "Almaty Tech Cup XII — Age of AI | Крупнейший тех-чемпионат Центральной Азии",
      description:
        "Almaty Tech Cup XII «Age of AI» — 30 июня – 1 июля, Алматы Арена. 3000+ участников, 14 дисциплин, 5 стран. Чемпионат по робототехнике, дронам, аэрокосмосу, кибербезопасности и ИИ.",
    },
    nav: {
      about: "О проекте",
      competitions: "Дисциплины",
      registration: "Регистрация",
      rules: "Правила",
      partners: "Партнёры",
      gallery: "Галерея",
      contacts: "Контакты",
    },
    cta: {
      register: "Регистрация",
      registerNow: "Зарегистрироваться",
      viewCompetitions: "Смотреть дисциплины",
      downloadRules: "Скачать правила",
      rules: "Правила",
      registration: "Регистрация",
      comingSoon: "Скоро",
      learnMore: "Подробнее",
      backToTop: "Наверх",
    },
    hero: {
      eyebrow: "XII сезон · Age of AI",
      title: "ALMATY TECH CUP",
      edition: "XII",
      theme: "AGE OF AI",
      dates: "30 июня – 1 июля",
      location: "Алматы Арена",
      lead: "Крупнейший технологический чемпионат Центральной Азии, развивающий человеческий капитал и будущее STEM.",
      countdownLabel: "До старта чемпионата",
      countdownUnits: { days: "дней", hours: "часов", minutes: "минут", seconds: "секунд" },
    },
    stats: {
      title: "Чемпионат в цифрах",
      items: {
        participants: "участников",
        disciplines: "дисциплин",
        guests: "гостей",
        countries: "стран",
      },
    },
    mission: {
      eyebrow: "Наша миссия",
      title: "Повысить человеческий капитал путём вовлечения молодёжи в STEM",
      lead: "Almaty Tech Cup — это платформа соревнований по ИИ и STEM, объединяющая робототехнику, инженерию, дрон-технологии, аэрокосмос, кибербезопасность, физический ИИ и прикладную науку. Она даёт студентам практический опыт работы с современными технологиями, командную работу, инженерное мышление и решения на основе ИИ.",
      values: {
        humanCapital: {
          title: "Человеческий капитал",
          text: "Воспитываем специалистов будущего и раскрываем потенциал нового поколения.",
        },
        globalStandards: {
          title: "Глобальные стандарты",
          text: "Программы и соревнования, соответствующие лучшим мировым практикам.",
        },
        economicImpact: {
          title: "Экономическое влияние",
          text: "Стимулируем интерес и инвестиции в высокотехнологичный сектор.",
        },
        innovation: {
          title: "Платформа инноваций",
          text: "Крупнейшая платформа по робототехнике и STEM в Казахстане и Центральной Азии.",
        },
        catalyst: {
          title: "Катализатор перемен",
          text: "Ежегодный центр технологического образования и соревнований в регионе.",
        },
      },
    },
    learning: {
      eyebrow: "Almaty Tech Cup XII",
      title: "Это — AI-соревнование",
      goalTitle: "Цель чемпионата",
      goalText:
        "Развивать новое поколение специалистов в сфере Artificial Intelligence, Robotics, Cybersecurity и Engineering через практические соревнования и технологические направления будущего.",
      envTitle: "Almaty Tech Cup создаёт среду",
      envText:
        "Где участники получают опыт работы с современными технологиями, инженерными задачами и AI-driven решениями через практику, командную работу и соревнования.",
    },
    competitions: {
      eyebrow: "Обучение через соревнования",
      title: "Дисциплины чемпионата",
      lead: "14 дисциплин, одна арена. Каждое направление — реальный инженерный вызов и командный проект.",
      ageLabel: "Категория",
      formatsLabel: "Форматы",
      skillsLabel: "Навыки",
      additionalTitle: "Дополнительные треки",
      additionalLead: "Новые технологические направления, список которых пополняется.",
    },
    registration: {
      eyebrow: "Регистрация",
      title: "Дисциплины и ссылки",
      lead: "Правила и регистрация по каждому направлению. Все документы открываются в новой вкладке.",
      colCompetition: "Дисциплина",
      colRules: "Правила",
      colRegistration: "Регистрация",
      colStatus: "Статус",
      statusOpen: "Открыта",
      statusSoon: "Скоро",
    },
    partners: {
      eyebrow: "Партнёры и поддержка",
      title: "Поддержка — залог успеха",
      lead: "Организаторы чемпионата, технологические партнёры и международные программы.",
    },
    gallery: {
      eyebrow: "Галерея",
      title: "Моменты прошлых Tech Cup",
      lead: "Энергия, команды, инженерия и победы.",
    },
    footer: {
      tagline: "Крупнейший чемпионат по STEM и робототехнике в Центральной Азии.",
      quickLinks: "Быстрые ссылки",
      competitions: "Дисциплины",
      contactTitle: "Контакты",
      contactNote: "Организационный комитет — контактные данные будут опубликованы скоро.",
      followUs: "Мы в соцсетях",
      rights: "Все права защищены.",
      placeholderEmail: "info@almatytechcup.kz",
    },
  },

  en: {
    meta: {
      title: "Almaty Tech Cup XII — Age of AI | Central Asia's leading tech championship",
      description:
        "Almaty Tech Cup XII 'Age of AI' — June 30 – July 1, Almaty Arena. 3000+ participants, 14 disciplines, 5 countries. A championship in robotics, drones, aerospace, cybersecurity and AI.",
    },
    nav: {
      about: "About",
      competitions: "Competitions",
      registration: "Registration",
      rules: "Rules",
      partners: "Partners",
      gallery: "Gallery",
      contacts: "Contacts",
    },
    cta: {
      register: "Register",
      registerNow: "Register now",
      viewCompetitions: "View competitions",
      downloadRules: "Download rules",
      rules: "Rules",
      registration: "Registration",
      comingSoon: "Coming soon",
      learnMore: "Learn more",
      backToTop: "Back to top",
    },
    hero: {
      eyebrow: "XII season · Age of AI",
      title: "ALMATY TECH CUP",
      edition: "XII",
      theme: "AGE OF AI",
      dates: "June 30 – July 1",
      location: "Almaty Arena",
      lead: "Central Asia's leading technology championship shaping human capital and the future of STEM.",
      countdownLabel: "Until the championship",
      countdownUnits: { days: "days", hours: "hours", minutes: "minutes", seconds: "seconds" },
    },
    stats: {
      title: "The championship in numbers",
      items: {
        participants: "participants",
        disciplines: "disciplines",
        guests: "guests",
        countries: "countries",
      },
    },
    mission: {
      eyebrow: "Our mission",
      title: "Increase human capital by engaging youth in STEM",
      lead: "Almaty Tech Cup is an AI and STEM competition platform that brings together robotics, engineering, drone technologies, aerospace, cybersecurity, physical AI and applied science. It gives students practical experience with modern technologies, teamwork, engineering thinking and AI-driven solutions.",
      values: {
        humanCapital: {
          title: "Human capital",
          text: "We grow the specialists of the future and unlock the potential of a new generation.",
        },
        globalStandards: {
          title: "Global standards",
          text: "Programs and competitions aligned with the world's best practices.",
        },
        economicImpact: {
          title: "Economic impact",
          text: "Stimulating interest and investment in the high-tech sector.",
        },
        innovation: {
          title: "Innovation platform",
          text: "The largest robotics and STEM platform in Kazakhstan and Central Asia.",
        },
        catalyst: {
          title: "Catalyst of change",
          text: "An annual hub of technological education and competition for the region.",
        },
      },
    },
    learning: {
      eyebrow: "Almaty Tech Cup XII",
      title: "This is an AI competition",
      goalTitle: "Goal of the championship",
      goalText:
        "Develop a new generation of specialists in Artificial Intelligence, Robotics, Cybersecurity and Engineering through practical competitions and future-oriented technology tracks.",
      envTitle: "Almaty Tech Cup creates the environment",
      envText:
        "Where participants gain experience with modern technologies, engineering challenges and AI-driven solutions through practice, teamwork and competition.",
    },
    competitions: {
      eyebrow: "Competition-based learning",
      title: "Competition tracks",
      lead: "14 disciplines, one arena. Every track is a real engineering challenge and a team project.",
      ageLabel: "Category",
      formatsLabel: "Formats",
      skillsLabel: "Skills",
      additionalTitle: "Additional tracks",
      additionalLead: "New technology tracks — the list keeps growing.",
    },
    registration: {
      eyebrow: "Registration",
      title: "Competitions & links",
      lead: "Rules and registration for every track. All documents open in a new tab.",
      colCompetition: "Competition",
      colRules: "Rules",
      colRegistration: "Registration",
      colStatus: "Status",
      statusOpen: "Open",
      statusSoon: "Soon",
    },
    partners: {
      eyebrow: "Partners & support",
      title: "Support is the key to success",
      lead: "Championship organizers, technology partners and international programs.",
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Moments from previous Tech Cup editions",
      lead: "Energy, teams, engineering and victories.",
    },
    footer: {
      tagline: "The largest STEM and robotics championship in Central Asia.",
      quickLinks: "Quick links",
      competitions: "Competitions",
      contactTitle: "Contacts",
      contactNote: "Organizing committee — contact details will be published soon.",
      followUs: "Follow us",
      rights: "All rights reserved.",
      placeholderEmail: "info@almatytechcup.kz",
    },
  },
} as const;

export type Messages = (typeof messages)[Locale];
