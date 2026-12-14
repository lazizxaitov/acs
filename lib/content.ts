export type Lang = "en" | "ru" | "uz";

export const languages: { code: Lang; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "ru", label: "Русский", short: "RU" },
  { code: "uz", label: "O‘zbekcha", short: "UZ" },
];

export const partners = [
  { name: "Multinational Mine Group", file: "multinational-mine-group.svg", width: 295, height: 40, dark: false },
  { name: "Pitworks Mining Group", file: "pitworks.png", width: 560, height: 241, dark: true },
  { name: "ALS", file: "als.png", width: 194, height: 194, dark: false },
  { name: "SGS", file: "sgs.svg", width: 744, height: 366, dark: false },
] as const;

export const content = {
  en: {
    nav: { services: "Capabilities", approach: "Approach", team: "Team", experts: "Experts", contact: "Contact" },
    hero: {
      eyebrow: "Central Asia · Geological exploration",
      title: "From outcrop to feasibility.",
      lead: "We turn early-stage exploration opportunities into technically sound, investment-ready mining projects.",
      primary: "Start a technical discussion",
      secondary: "Explore our capabilities",
      proof: "Field-driven. Senior-led. Internationally aligned.",
    },
    partnersLabel: "Selected relationships & delivery network",
    intro: {
      kicker: "A hands-on technical partner",
      title: "Clarity for every critical exploration decision.",
      body: "ACS Exploration combines deep regional knowledge, practical field execution and international reporting standards. We work alongside licence holders, explorers and investors from target generation through resource definition and feasibility.",
      items: [
        ["Senior involvement", "The specialists who design the programme stay close to the fieldwork, data and decisions."],
        ["Regional fluency", "Local operating knowledge across Uzbekistan, Kazakhstan, Türkiye and Saudi Arabia."],
        ["Decision-ready outputs", "Usable technical work that reduces uncertainty, supports financing and keeps projects moving."],
      ],
    },
    lifecycle: {
      kicker: "End-to-end capability",
      title: "One technical thread, from first signal to financeable asset.",
      steps: ["Target generation", "Field exploration", "Drilling & QA/QC", "Resource modelling", "Studies & feasibility"],
    },
    services: {
      kicker: "Capabilities",
      title: "Built around the project lifecycle.",
      body: "Integrated programmes, rigorous data and senior technical judgement — scoped around the questions that matter most.",
      cards: [
        ["Exploration strategy", "Greenfield and brownfield programme design, mapping, geochemistry, geophysics and target prioritisation."],
        ["Field operations", "Drilling supervision, core logging, spectral logging, trenching, sampling and remote-area logistics."],
        ["Data & QA/QC", "Digital field capture, cloud databases and auditable quality protocols aligned with international practice."],
        ["Geological modelling", "Integrated 3D interpretation and resource modelling using Leapfrog, Micromine and multidisciplinary datasets."],
        ["Studies & feasibility", "Scoping, PEA, pre-feasibility and feasibility-stage geological work and study management."],
        ["Technical advisory", "Due diligence, independent reviews, project generation and portfolio prioritisation for investors."],
      ],
    },
    region: {
      kicker: "Regional focus",
      title: "Central Asian knowledge. International technical discipline.",
      body: "We help international investors navigate local requirements while giving regional project owners access to globally recognised methods, software and peer review.",
      stats: [["4", "active markets"], ["3", "working languages"], ["1", "integrated project team"]],
      countries: ["Uzbekistan", "Kazakhstan", "Türkiye", "Saudi Arabia"],
    },
    team: {
      kicker: "Our team",
      title: "A compact team with broad technical reach.",
      body: "No hand-offs to anonymous junior layers. Each assignment is assembled around the project and stays connected from field execution to investor communication.",
      roles: [
        ["Field leadership", "Geologists experienced in remote operations, drilling programmes and practical problem solving."],
        ["Resource & data", "Modelling, data management and QA/QC specialists who build traceable technical foundations."],
        ["Study integration", "Senior practitioners who connect geology, economics, reporting and project strategy."],
      ],
      link: "Meet our expert network",
    },
    experts: {
      kicker: "Expert network",
      title: "The right expertise, brought in at the right moment.",
      body: "Our core team works with recognised independent specialists for peer review and project-specific disciplines — extending capability without adding unnecessary overhead.",
      cta: "Explore expert capabilities",
    },
    contact: {
      kicker: "Start with the technical question",
      title: "Tell us where the uncertainty sits.",
      body: "We will help shape a focused scope — from a rapid independent review to a full exploration or feasibility work programme.",
      email: "Discuss a project",
      linkedin: "Follow ACS on LinkedIn",
    },
    footer: "Trusted technical partner for mineral exploration and project development.",
  },
  ru: {
    nav: { services: "Компетенции", approach: "Подход", team: "Команда", experts: "Эксперты", contact: "Контакты" },
    hero: {
      eyebrow: "Центральная Азия · Геологоразведка",
      title: "От обнажения до ТЭО.",
      lead: "Мы превращаем перспективные участки ранней стадии в технически обоснованные и инвестиционно привлекательные горные проекты.",
      primary: "Обсудить проект",
      secondary: "Наши компетенции",
      proof: "Работаем в поле. Руководят старшие специалисты. Международные стандарты.",
    },
    partnersLabel: "Избранные партнёрства и производственная сеть",
    intro: {
      kicker: "Практический технический партнёр",
      title: "Ясность для каждого важного решения.",
      body: "ACS Exploration объединяет глубокое знание региона, практическое полевое исполнение и международные стандарты отчётности. Мы сопровождаем владельцев лицензий, геологоразведочные компании и инвесторов от генерации целей до оценки ресурсов и ТЭО.",
      items: [
        ["Участие старших специалистов", "Те, кто проектирует программу, остаются вовлечены в полевые работы, данные и решения."],
        ["Знание региона", "Практический опыт работы в Узбекистане, Казахстане, Турции и Саудовской Аравии."],
        ["Результаты для решений", "Техническая работа снижает неопределённость, поддерживает финансирование и двигает проект вперёд."],
      ],
    },
    lifecycle: {
      kicker: "Сквозная компетенция",
      title: "Единая техническая логика — от первого сигнала до финансируемого актива.",
      steps: ["Генерация целей", "Полевые работы", "Бурение и QA/QC", "Моделирование ресурсов", "Исследования и ТЭО"],
    },
    services: {
      kicker: "Компетенции",
      title: "Вокруг полного жизненного цикла проекта.",
      body: "Интегрированные программы, проверяемые данные и решения старших специалистов — в фокусе вопросы, влияющие на ценность проекта.",
      cards: [
        ["Стратегия разведки", "Проектирование greenfield- и brownfield-программ, картирование, геохимия, геофизика и приоритизация целей."],
        ["Полевые операции", "Надзор за бурением, документация керна, спектральный каротаж, траншеи, опробование и логистика."],
        ["Данные и QA/QC", "Цифровой сбор данных, облачные базы и аудируемые протоколы качества."],
        ["Геологическое моделирование", "Интегрированная 3D-интерпретация и моделирование ресурсов в Leapfrog и Micromine."],
        ["Исследования и ТЭО", "Scoping, PEA, пред-ТЭО и геологические работы стадии ТЭО, управление исследованиями."],
        ["Технический консалтинг", "Due diligence, независимые обзоры, генерация проектов и приоритизация портфеля."],
      ],
    },
    region: {
      kicker: "Региональный фокус",
      title: "Знание Центральной Азии. Международная техническая дисциплина.",
      body: "Мы помогаем международным инвесторам работать с местными требованиями, а владельцам региональных проектов — применять признанные методы, ПО и независимый peer review.",
      stats: [["4", "рынка работы"], ["3", "рабочих языка"], ["1", "единая команда проекта"]],
      countries: ["Узбекистан", "Казахстан", "Турция", "Саудовская Аравия"],
    },
    team: {
      kicker: "Наша команда",
      title: "Компактная команда с широким техническим охватом.",
      body: "Без передачи проекта безымянным уровням младших консультантов. Команда формируется под задачу и остаётся связанной от полевых работ до общения с инвесторами.",
      roles: [
        ["Полевое руководство", "Геологи с опытом удалённых работ, буровых программ и практического решения задач."],
        ["Ресурсы и данные", "Специалисты по моделированию, управлению данными и QA/QC."],
        ["Интеграция исследований", "Старшие специалисты, связывающие геологию, экономику, отчётность и стратегию."],
      ],
      link: "Познакомиться с экспертной сетью",
    },
    experts: {
      kicker: "Экспертная сеть",
      title: "Нужная экспертиза — в нужный момент.",
      body: "Основная команда привлекает независимых профильных специалистов для peer review и специализированных задач — без лишних накладных расходов.",
      cta: "Компетенции экспертов",
    },
    contact: {
      kicker: "Начнём с технического вопроса",
      title: "Расскажите, где находится неопределённость.",
      body: "Мы предложим сфокусированный объём работ — от быстрой независимой проверки до полной программы разведки или ТЭО.",
      email: "Обсудить проект",
      linkedin: "ACS в LinkedIn",
    },
    footer: "Надёжный технический партнёр в геологоразведке и развитии проектов.",
  },
  uz: {
    nav: { services: "Xizmatlar", approach: "Yondashuv", team: "Jamoa", experts: "Ekspertlar", contact: "Aloqa" },
    hero: {
      eyebrow: "Markaziy Osiyo · Geologik qidiruv",
      title: "Yer yuzasidan texnik-iqtisodiy asosgacha.",
      lead: "Biz dastlabki qidiruv imkoniyatlarini texnik jihatdan asoslangan va investitsiyaga tayyor kon loyihalariga aylantiramiz.",
      primary: "Loyihani muhokama qilish",
      secondary: "Imkoniyatlarimiz",
      proof: "Dala tajribasi. Yetakchi mutaxassislar. Xalqaro standartlar.",
    },
    partnersLabel: "Tanlangan hamkorliklar va ijro tarmog‘i",
    intro: {
      kicker: "Amaliy texnik hamkor",
      title: "Har bir muhim qaror uchun aniqlik.",
      body: "ACS Exploration mintaqaviy bilim, amaliy dala ishlari va xalqaro hisobot standartlarini birlashtiradi. Biz litsenziya egalari, qidiruv kompaniyalari va investorlarni maqsad tanlashdan resurslarni baholash va texnik-iqtisodiy asoslashgacha qo‘llab-quvvatlaymiz.",
      items: [
        ["Yetakchi mutaxassislar", "Dasturni tuzgan mutaxassislar dala ishlari, ma’lumotlar va qarorlarda bevosita qatnashadi."],
        ["Mintaqaviy tajriba", "O‘zbekiston, Qozog‘iston, Turkiya va Saudiya Arabistonidagi amaliy ish tajribasi."],
        ["Qarorga tayyor natija", "Ishlarimiz noaniqlikni kamaytiradi, moliyalashtirishni qo‘llab-quvvatlaydi va loyihani tezlashtiradi."],
      ],
    },
    lifecycle: {
      kicker: "To‘liq sikl",
      title: "Birinchi belgidan moliyalashtiriladigan aktivgacha yagona texnik yo‘nalish.",
      steps: ["Maqsadlarni aniqlash", "Dala qidiruvi", "Burg‘ilash va QA/QC", "Resurs modeli", "Tadqiqot va TIA"],
    },
    services: {
      kicker: "Xizmatlar",
      title: "Loyihaning butun hayot sikli uchun.",
      body: "Integratsiyalashgan dasturlar, ishonchli ma’lumotlar va yetakchi texnik xulosa — loyiha qiymatiga ta’sir qiladigan savollarga qaratilgan.",
      cards: [
        ["Qidiruv strategiyasi", "Greenfield va brownfield dasturlari, xaritalash, geokimyo, geofizika va maqsadlarni ustuvorlashtirish."],
        ["Dala operatsiyalari", "Burg‘ilash nazorati, kern tavsifi, spektral o‘lchov, transheya, namuna olish va logistika."],
        ["Ma’lumotlar va QA/QC", "Raqamli dala ma’lumotlari, bulut bazalari va tekshiriladigan sifat protokollari."],
        ["Geologik modellashtirish", "Leapfrog va Micromine asosida integratsiyalashgan 3D talqin va resurs modeli."],
        ["Tadqiqot va TIA", "Scoping, PEA, pre-feasibility va feasibility bosqichidagi geologik ishlar."],
        ["Texnik maslahat", "Due diligence, mustaqil tekshiruv, loyiha yaratish va portfelni ustuvorlashtirish."],
      ],
    },
    region: {
      kicker: "Mintaqaviy yo‘nalish",
      title: "Markaziy Osiyo bilimi. Xalqaro texnik intizom.",
      body: "Biz xalqaro investorlarga mahalliy talablarni tushunishda, mintaqaviy loyiha egalariga esa tan olingan usullar, dasturlar va mustaqil ekspertizadan foydalanishda yordam beramiz.",
      stats: [["4", "faol bozor"], ["3", "ish tili"], ["1", "yagona loyiha jamoasi"]],
      countries: ["O‘zbekiston", "Qozog‘iston", "Turkiya", "Saudiya Arabistoni"],
    },
    team: {
      kicker: "Bizning jamoa",
      title: "Ixcham jamoa, keng texnik qamrov.",
      body: "Loyiha noma’lum kichik maslahatchilarga topshirilmaydi. Har bir jamoa vazifaga mos tuziladi va dala ishlaridan investorlar bilan muloqotgacha bog‘liq qoladi.",
      roles: [
        ["Dala rahbariyati", "Uzoq hududlar, burg‘ilash dasturlari va amaliy masalalarda tajribali geologlar."],
        ["Resurs va ma’lumotlar", "Modellashtirish, ma’lumot boshqaruvi va QA/QC mutaxassislari."],
        ["Tadqiqot integratsiyasi", "Geologiya, iqtisodiyot, hisobot va strategiyani birlashtiruvchi katta mutaxassislar."],
      ],
      link: "Ekspertlar tarmog‘i bilan tanishing",
    },
    experts: {
      kicker: "Ekspertlar tarmog‘i",
      title: "Kerakli ekspertiza — kerakli vaqtda.",
      body: "Asosiy jamoamiz mustaqil mutaxassislarni peer review va maxsus yo‘nalishlar uchun jalb qiladi — ortiqcha xarajatlarsiz imkoniyatlarni kengaytiradi.",
      cta: "Ekspert imkoniyatlari",
    },
    contact: {
      kicker: "Texnik savoldan boshlaymiz",
      title: "Noaniqlik qayerda ekanini ayting.",
      body: "Biz tezkor mustaqil tekshiruvdan to‘liq qidiruv yoki TIA dasturigacha aniq ish ko‘lamini shakllantiramiz.",
      email: "Loyihani muhokama qilish",
      linkedin: "ACS LinkedIn sahifasi",
    },
    footer: "Geologik qidiruv va loyihalarni rivojlantirish bo‘yicha ishonchli texnik hamkor.",
  },
};

export type SiteContent = (typeof content)[Lang];
