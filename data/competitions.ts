// ---------------------------------------------------------------------------
// Structured competition data for Almaty Tech Cup XII.
// Every card on the site is generated from this single source of truth.
//
// • Localized<> fields carry kk / ru / en strings.
// • rulesUrl / registrationUrl: external docs — `null` renders as "Coming soon".
// • image: background photo in /public/photos.  ❗ Placeholders — replace with
//   discipline-specific photography when available.
// • logo: partner/program logo in /public/logos (optional).
// • All official rule/registration links are taken verbatim from the brief and
//   must NOT be invented or altered.
// ---------------------------------------------------------------------------

import type { Localized } from "@/i18n/messages";

export type CompetitionStatus = "open" | "soon";

export interface Competition {
  id: string;
  name: Localized;
  /** Short tagline shown on the card. */
  tagline: Localized;
  description: Localized;
  /** Optional age / category line. */
  category?: Localized;
  /** Optional bullet lists (formats, sub-categories, tiers, skills…). */
  formats?: Localized<string[]>;
  skills?: Localized<string[]>;
  rulesUrl: string | null;
  /** Optional secondary rules document (e.g. RoboCup Soccer). */
  rulesUrlSecondary?: string | null;
  registrationUrl: string | null;
  image: string;
  /** object-position for the card photo (Tailwind class). Defaults to centre. */
  imagePosition?: string;
  logo?: string;
  accent: "neon" | "violet";
  featured?: boolean;
}

export const competitions: Competition[] = [
  // ---------------------------------------------------------------- FIRST AGE
  {
    id: "first-robotics",
    name: {
      kk: "FIRST ROBOTICS",
      ru: "FIRST ROBOTICS",
      en: "FIRST ROBOTICS",
    },
    tagline: {
      kk: "Season Events 2025–2026 · Kazakhstan",
      ru: "Season Events 2025–2026 · Kazakhstan",
      en: "Season Events 2025–2026 · Kazakhstan",
    },
    description: {
      kk: "Жас инноваторларға арналған FIRST бағдарламалары: инженерия, командалық жұмыс, робот дизайны және STEM құндылықтарына негізделген LEGO және робототехника сынақтары.",
      ru: "Программы FIRST для юных инноваторов: LEGO- и робото-челленджи, сфокусированные на инженерии, командной работе, дизайне роботов и ценностях STEM.",
      en: "FIRST programs for young innovators — LEGO-based and robotics challenges focused on engineering, teamwork, robot design and STEM values.",
    },
    category: {
      kk: "4–18 жас",
      ru: "4–18 лет",
      en: "Ages 4–18",
    },
    formats: {
      kk: [
        "FIRST LEGO League Discover",
        "FIRST LEGO League Explore",
        "FIRST LEGO League Challenge",
        "FIRST Tech Challenge",
      ],
      ru: [
        "FIRST LEGO League Discover",
        "FIRST LEGO League Explore",
        "FIRST LEGO League Challenge",
        "FIRST Tech Challenge",
      ],
      en: [
        "FIRST LEGO League Discover",
        "FIRST LEGO League Explore",
        "FIRST LEGO League Challenge",
        "FIRST Tech Challenge",
      ],
    },
    rulesUrl:
      "https://docs.google.com/document/d/1pInWPGsWmnGfucLv6sX9e5-lRbiVrZ5s5p2I52W-6lc/edit?usp=sharing",
    registrationUrl:
      "https://docs.google.com/spreadsheets/d/1WcBFID2UMfVWCR8q4frOseBpoP77fuKTalk5_GR8QUQ/edit?usp=sharing",
    image: "/photos/categories/first-robotics.jpg",
    logo: "/logos/first-tech-challenge.png",
    accent: "neon",
    featured: true,
  },

  // ---------------------------------------------------------- Alem Drone League
  {
    id: "alem-drone-league",
    name: {
      kk: "Alem Drone League",
      ru: "Alem Drone League",
      en: "Alem Drone League",
    },
    tagline: {
      kk: "Ұшу шайқастары",
      ru: "Лётные баталии",
      en: "Aerial battles",
    },
    description: {
      kk: "FPV-пилотаж, дрон-симуляторлар, дрон-футбол, стратегия және кибер-спорт форматтарына негізделген дрон технологиялары жарысы.",
      ru: "Соревнование дрон-технологий: FPV-пилотирование, дрон-симуляторы, дрон-футбол, стратегия и киберспортивные форматы.",
      en: "A drone-technology competition focused on FPV piloting, drone simulators, drone soccer, strategy and cyber-sport formats.",
    },
    formats: {
      kk: ["Tiny Whoop Drone", "DCL Simulator", "Drone Soccer"],
      ru: ["Tiny Whoop Drone", "DCL Simulator", "Drone Soccer"],
      en: ["Tiny Whoop Drone", "DCL Simulator", "Drone Soccer"],
    },
    rulesUrl:
      "https://docs.google.com/document/d/1ad2pLAbtIqky_1D1SySe1CbtaVHD-lkTpq07NLwdpj4/edit?usp=sharing",
    registrationUrl: "https://forms.gle/M5QmjkYfPMZYFJvu5",
    image: "/photos/categories/alem-drone-league.jpg",
    logo: "/logos/alem-drone-league.png",
    accent: "violet",
    featured: true,
  },

  // ------------------------------------------------------- World Space Olympiad
  {
    id: "wso",
    name: {
      kk: "World Space Olympiad (WSO)",
      ru: "World Space Olympiad (WSO)",
      en: "World Space Olympiad (WSO)",
    },
    tagline: {
      kk: "Аэроғарыш",
      ru: "Аэрокосмос",
      en: "Aerospace",
    },
    description: {
      kk: "Зымырандар, CanSat, CubeSat, роверлер және ғарышқа қатысты ғылыми жобалармен айналысатын студенттер мен жас инноваторларға арналған аэроғарыш алаңы.",
      ru: "Аэрокосмическая платформа для студентов и юных инноваторов, работающих над ракетами, CanSat, CubeSat, роверами и научными космическими проектами.",
      en: "An aerospace platform for students and young innovators working on rockets, CanSat, CubeSat, rovers and space-related scientific projects.",
    },
    formats: {
      kk: ["CanSat", "CubeSat", "Rovers", "Inventors"],
      ru: ["CanSat", "CubeSat", "Rovers", "Inventors"],
      en: ["CanSat", "CubeSat", "Rovers", "Inventors"],
    },
    rulesUrl: "https://shorturl.at/M5fXl",
    registrationUrl: "https://www.wso.space/ru#categories",
    image: "/photos/categories/wso.jpg",
    imagePosition: "object-top",
    logo: "/logos/wso.png",
    accent: "neon",
    featured: true,
  },

  // ------------------------------------------------------------------ Future Race
  {
    id: "future-race",
    name: {
      kk: "Future Race",
      ru: "Future Race",
      en: "Future Race",
    },
    tagline: {
      kk: "Болашақ көлік жарысы",
      ru: "Гонка будущего",
      en: "Race of the future",
    },
    description: {
      kk: "Студенттер құрастырған көліктер мен болашақ мобильділік жобаларына арналған инженерлік жарыс. Нақты прототиптер, R&D, автономды жүйелер және болашақ логистикасы.",
      ru: "Инженерная гонка болидов, построенных студентами, и проектов будущей мобильности. Реальные прототипы, R&D, автономные системы и логистика будущего.",
      en: "An engineering race for student-built vehicles and future-mobility projects. Real prototypes, R&D, autonomous systems and future logistics.",
    },
    formats: {
      kk: [
        "Tier 1: оқушылар, шағын электрокарттар және автономды паркинг",
        "Tier 2: студенттер, F1 kit, автопилот және телеметрия",
        "Tier 3: мамандар 20+, толық көлемді көліктер, LiDAR, RADAR және AI",
      ],
      ru: [
        "Tier 1: школьники, малые электрокарты и автономная парковка",
        "Tier 2: студенты, F1 kit, автопилот и телеметрия",
        "Tier 3: специалисты 20+, полноразмерные авто, LiDAR, RADAR и ИИ",
      ],
      en: [
        "Tier 1: school students, small electric carts and autonomous parking",
        "Tier 2: students, F1 kit, autopilot and telemetry",
        "Tier 3: specialists 20+, full-scale vehicles, LiDAR, RADAR and AI",
      ],
    },
    rulesUrl:
      "https://drive.google.com/file/d/1y_COiSfMwgDHG4Bv0Ul7kbWy8bPY51YE/view?usp=drive_link",
    registrationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLScJx3cBqXuLJZuPlmoZFnDDPnFRXVX1Z3OTfK3NfPAdIlwGIA/viewform",
    image: "/photos/categories/future-race.jpg",
    logo: "/logos/future-race.png",
    accent: "violet",
    featured: true,
  },

  // ---------------------------------------------------------------- Battle of Bots
  {
    id: "battle-of-bots",
    name: {
      kk: "Battle of Bots",
      ru: "Battle of Bots",
      en: "Battle of Bots",
    },
    tagline: {
      kk: "Робот шайқасы",
      ru: "Битва роботов",
      en: "Robot combat",
    },
    description: {
      kk: "Командалар бір-бірімен жекпе-жекке арналған өз шайқас роботтарын құрастырып, бағдарламалайтын робот шайқасы жарысы.",
      ru: "Соревнование боевых роботов, где команды проектируют, строят и программируют собственных роботов для поединков один на один.",
      en: "A robot-combat competition where teams design, build and program their own battle robots for one-on-one matches.",
    },
    skills: {
      kk: ["Механикалық дизайн", "Робот құрастыру", "Инженерлік жобалау", "Бағдарламалау"],
      ru: ["Механический дизайн", "Конструирование роботов", "Инженерное проектирование", "Программирование"],
      en: ["Mechanical design", "Robot construction", "Engineering design", "Programming"],
    },
    rulesUrl:
      "https://drive.google.com/drive/folders/1Jf2QDsflhCtVI1B6w71eD0Iy2uUPzbyS?usp=sharing",
    registrationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSd-nmB76drgiugZsfr2Ta-X_U3_84MbnOU6zbwaOi6u7JUnRA/viewform?usp=sharing&ouid=111781222451180542451",
    image: "/photos/categories/battle-of-bots.jpg",
    imagePosition: "object-bottom",
    logo: "/logos/battle-of-bots.png",
    accent: "neon",
    featured: true,
  },

  // ----------------------------------------------------------- Physical AI Hackathon
  {
    id: "physical-ai-hackathon",
    name: {
      kk: "Physical AI Hackathon",
      ru: "Physical AI Hackathon",
      en: "Physical AI Hackathon",
    },
    tagline: {
      kk: "48 сағаттық хакатон",
      ru: "48-часовой хакатон",
      en: "48-hour hackathon",
    },
    description: {
      kk: "Командалар гуманоид роботты «тірілтіп», қабылдау, навигация, локомоция, манипуляция, дауыспен өзара әрекеттесу, диалог және қауіпсіздікпен жұмыс істейтін 48 сағаттық хакатон.",
      ru: "48-часовой хакатон, где команды «оживляют» человекоподобного робота, работая над восприятием, навигацией, локомоцией, манипуляцией, голосовым взаимодействием, диалогом и безопасностью.",
      en: "A 48-hour hackathon where teams bring a humanoid robot to life — working on perception, navigation, locomotion, manipulation, voice interaction, dialogue and safety.",
    },
    formats: {
      kk: ["Unitree Robotics", "Motion / Locomotion", "Manipulation", "Voice / Dialogue & Safety"],
      ru: ["Unitree Robotics", "Motion / Locomotion", "Manipulation", "Voice / Dialogue & Safety"],
      en: ["Unitree Robotics", "Motion / Locomotion", "Manipulation", "Voice / Dialogue & Safety"],
    },
    rulesUrl:
      "https://drive.google.com/file/d/18QFtYZAW-W3ULaq5YplSWEQThepw8-gy/view?usp=drive_link",
    registrationUrl: "https://forms.gle/Nj3bKcqV3ddPDBuC8",
    image: "/photos/categories/physical-ai-hackathon.jpg",
    accent: "violet",
    featured: true,
  },

  // ---------------------------------------------------------------- RoboCup Soccer
  {
    id: "robocup-soccer",
    name: {
      kk: "RoboCup Soccer",
      ru: "RoboCup Soccer",
      en: "RoboCup Soccer",
    },
    tagline: {
      kk: "2050 жылға дейінгі жол",
      ru: "Путь к 2050 году",
      en: "The road to 2050",
    },
    description: {
      kk: "Робототехника, бағдарламалау, компьютерлік көру, стратегия және командалық жұмысты біріктіретін автономды робот футболы.",
      ru: "Соревнование автономных роботов по футболу, объединяющее робототехнику, программирование, компьютерное зрение, стратегию и командную работу.",
      en: "An autonomous robot-football competition combining robotics, programming, computer vision, strategy and teamwork.",
    },
    skills: {
      kk: ["AI стратегиясы", "Компьютерлік көру", "Локомоция", "Командалық өзара әрекет"],
      ru: ["AI-стратегия", "Компьютерное зрение", "Локомоция", "Командное взаимодействие"],
      en: ["AI strategy", "Computer vision", "Locomotion", "Team coordination"],
    },
    rulesUrl:
      "https://drive.google.com/file/d/1tZnciFQQVncMEkeskXn50u7GXwQ_I3pE/view?usp=drive_link",
    rulesUrlSecondary:
      "https://drive.google.com/file/d/13PX9Y6qYIiXGBdim6PBnEFzQKHLCk0lZ/view?usp=drive_link",
    registrationUrl: "https://forms.gle/VLCmEuJFQhpfz4E79",
    image: "/photos/categories/robocup-soccer.jpg",
    logo: "/logos/robocup-soccer.png",
    accent: "neon",
    featured: true,
  },

  // ------------------------------------------------------------------- ABU Robocon
  {
    id: "abu-robocon",
    name: {
      kk: "ABU Robocon",
      ru: "ABU Robocon",
      en: "ABU Robocon",
    },
    tagline: {
      kk: "Халықаралық робототехника",
      ru: "Международная робототехника",
      en: "International robotics",
    },
    description: {
      kk: "Командалар арнайы аренада инженерлік миссияларды орындау үшін автономды және басқарылатын роботтар жасайтын халықаралық робототехника санаты.",
      ru: "Международная категория робототехники, где команды создают автономных и управляемых роботов для инженерных миссий на специальной арене.",
      en: "An international robotics category where teams create autonomous and controlled robots for engineering missions on a special arena.",
    },
    skills: {
      kk: ["Механика", "Электроника", "Бағдарламалау", "Робот стратегиясы"],
      ru: ["Механика", "Электроника", "Программирование", "Стратегия робота"],
      en: ["Mechanics", "Electronics", "Programming", "Robot strategy"],
    },
    rulesUrl: null, // Coming soon — no official rules link provided yet.
    registrationUrl: "https://forms.gle/zELJzLHxV3Y4i66a9",
    image: "/photos/categories/abu-robocon.jpg",
    logo: "/logos/abu-robocon.png",
    accent: "violet",
    featured: true,
  },

  // ----------------------------------------------------- AI STEM CUP (supported by PASCO)
  {
    id: "ai-stem-cup",
    name: {
      kk: "AI STEM CUP",
      ru: "AI STEM CUP",
      en: "AI STEM CUP",
    },
    tagline: {
      kk: "PASCO қолдауымен",
      ru: "При поддержке PASCO",
      en: "Supported by PASCO",
    },
    description: {
      kk: "PASCO қолдауымен STEM және AI-ге бағытталған жарыс. Сенсорлармен, деректермен, эксперименттермен және қолданбалы AI-мен жұмыс істейтін оқушыларға арналған білім беру трегі.",
      ru: "Соревнование по STEM и ИИ при поддержке PASCO. Образовательный трек для учащихся, работающих с датчиками, данными, экспериментами и прикладным ИИ.",
      en: "A STEM- and AI-focused competition supported by PASCO. An educational technology track for students working with sensors, data, experiments and applied AI.",
    },
    rulesUrl: null,
    registrationUrl: null,
    image: "/photos/categories/ai-stem-cup.jpg",
    accent: "neon",
    featured: true,
  },

  // ---------------------------------------------------------------- RoboCup Rescue
  {
    id: "robocup-rescue",
    name: {
      kk: "RoboCup Rescue",
      ru: "RoboCup Rescue",
      en: "RoboCup Rescue",
    },
    tagline: {
      kk: "Құтқару роботтары",
      ru: "Роботы-спасатели",
      en: "Rescue robotics",
    },
    description: {
      kk: "Роботтар күрделі рельефте апаттық-құтқару миссияларын орындайтын автономды навигация мен карта құру жарысы.",
      ru: "Соревнование, где роботы выполняют аварийно-спасательные миссии на сложном рельефе: автономная навигация и построение карты.",
      en: "A competition where robots perform search-and-rescue missions over rough terrain — autonomous navigation and mapping.",
    },
    skills: {
      kk: ["Автономды навигация", "Карта құру", "Сенсорлар", "Командалық жұмыс"],
      ru: ["Автономная навигация", "Построение карты", "Сенсоры", "Командная работа"],
      en: ["Autonomous navigation", "Mapping", "Sensor fusion", "Teamwork"],
    },
    rulesUrl: null,
    registrationUrl: null,
    image: "/photos/categories/robocup-rescue.jpg",
    logo: "/logos/robocup-rescue.png",
    accent: "violet",
    featured: true,
  },
];

// Additional / emerging tracks shown in a lighter "coming soon" grid.
export const additionalTracks: Competition[] = [
  {
    id: "ctf-cybersecurity",
    name: {
      kk: "CTF — Киберқауіпсіздік",
      ru: "CTF — Кибербезопасность",
      en: "CTF — Cybersecurity Challenge",
    },
    tagline: {
      kk: "Capture The Flag",
      ru: "Capture The Flag",
      en: "Capture The Flag",
    },
    description: {
      kk: "Командалар нақты сценарийлерде осалдықтарды тауып, қорғаныс пен шабуыл дағдыларын сынайтын киберқауіпсіздік сайысы.",
      ru: "Соревнование по кибербезопасности, где команды находят уязвимости в реальных сценариях и проверяют навыки защиты и атаки.",
      en: "A cybersecurity competition where teams find vulnerabilities in real scenarios and test offensive and defensive skills.",
    },
    rulesUrl: null,
    registrationUrl: null,
    image: "/photos/categories/ctf.jpg",
    accent: "neon",
  },
  {
    id: "smart-sarbaz",
    name: {
      kk: "Smart Sarbaz",
      ru: "Smart Sarbaz",
      en: "Smart Sarbaz",
    },
    tagline: {
      kk: "Military Tech",
      ru: "Military Tech",
      en: "Military Tech",
    },
    description: {
      kk: "«Жас Сарбаз» инженерлік-технологиялық бағыты: робототехника, ұшқышсыз технологиялар, бағдарламалау және заманауи инженерлік шешімдер.",
      ru: "Инженерно-технологическое направление движения «Жас Сарбаз»: робототехника, беспилотные технологии, программирование и современные инженерные решения.",
      en: "The engineering track of the 'Jas Sarbaz' movement — robotics, unmanned technologies, programming and modern engineering solutions.",
    },
    skills: {
      kk: ["Инженерлік ойлау", "Ұшқышсыз технологиялар", "Техникалық жүйелер", "Электроника"],
      ru: ["Инженерное мышление", "Беспилотные технологии", "Технические системы", "Электроника"],
      en: ["Engineering thinking", "Unmanned tech", "Technical systems", "Electronics"],
    },
    rulesUrl: null,
    registrationUrl: null,
    image: "/photos/categories/smart-sarbaz.jpg",
    imagePosition: "object-top",
    accent: "neon",
  },
  {
    id: "hour-of-ai",
    name: {
      kk: "Hour of AI",
      ru: "Hour of AI",
      en: "Hour of AI",
    },
    tagline: {
      kk: "AI сағаты",
      ru: "Час ИИ",
      en: "An hour with AI",
    },
    description: {
      kk: "Әр келушіге арналған AI-мен интерактивті танысу: заманауи құралдарды қолданып, бір сағатта алғашқы AI-жобаңды жаса.",
      ru: "Интерактивное знакомство с ИИ для каждого гостя: создай свой первый AI-проект за час с помощью современных инструментов.",
      en: "An interactive intro to AI for every guest — build your first AI project in an hour with modern tools.",
    },
    rulesUrl: null,
    registrationUrl: null,
    image: "/photos/categories/hour-of-ai.jpg",
    logo: "/logos/hour-of-ai.png",
    accent: "violet",
  },
];

export const allCompetitions = [...competitions, ...additionalTracks];

// --------------------------------------------------------------------------
// Headline statistics shown in the Stats section.
// --------------------------------------------------------------------------
export interface Stat {
  id: string;
  value: number;
  suffix: string;
  labelKey: "participants" | "disciplines" | "guests" | "countries";
}

export const stats: Stat[] = [
  { id: "participants", value: 3000, suffix: "+", labelKey: "participants" },
  { id: "disciplines", value: 14, suffix: "", labelKey: "disciplines" },
  { id: "guests", value: 10000, suffix: "+", labelKey: "guests" },
  { id: "countries", value: 5, suffix: "", labelKey: "countries" },
];

// --------------------------------------------------------------------------
// Partner / supporter logos.
// ❗ Replace placeholder entries (logo: null) with real files in /public/logos.
// --------------------------------------------------------------------------
export interface Partner {
  name: string;
  logo: string | null;
}

// Official supporters / organizers. Logo files live in /public/logos/supporters.
// To add a supporter, drop its file there and append an entry here.
export const partners: Partner[] = [
  { name: "USTEM Foundation", logo: "/logos/supporters/ustem.png" },
  { name: "Almaty Daryny", logo: "/logos/supporters/almaty-daryny.png" },
  { name: "Almaty City", logo: "/logos/supporters/almaty-coat.png" },
  { name: "Astana Hub", logo: "/logos/supporters/astana-hub.png" },
  { name: "Ashyq Aspan", logo: "/logos/supporters/ashyq-aspan.png" },
  { name: "Daryn RNPC", logo: "/logos/supporters/daryn-rncp.png" },
];
