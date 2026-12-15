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
      title: "От обнажения пород до ТЭО.",
      lead: "Мы помогаем превратить перспективные объекты на ранних стадиях разведки в технически обоснованные горнодобывающие проекты, готовые к привлечению инвестиций.",
      primary: "Обсудить проект",
      secondary: "Наши компетенции",
      proof: "Полевой опыт. Руководство опытных специалистов. Международные стандарты.",
    },
    partnersLabel: "Партнёры и организации, с которыми мы работаем",
    intro: {
      kicker: "Технический партнёр с полевым опытом",
      title: "Техническая ясность для каждого важного решения.",
      body: "ACS Exploration сочетает глубокое знание региона, практический опыт полевых работ и международные стандарты отчётности. Мы работаем с владельцами лицензий, геологоразведочными компаниями и инвесторами на всех этапах — от выделения перспективных участков до оценки ресурсов и подготовки ТЭО.",
      items: [
        ["Участие старших специалистов", "Специалисты, которые разрабатывают программу, остаются вовлечёнными в полевые работы, анализ данных и принятие решений."],
        ["Знание региона", "Практический опыт работы в Узбекистане, Казахстане, Турции и Саудовской Аравии."],
        ["Основа для решений", "Технические материалы снижают неопределённость, помогают привлечь финансирование и продвигать проект."],
      ],
    },
    lifecycle: {
      kicker: "Полный цикл работ",
      title: "Единый технический подход — от первых признаков оруденения до проекта, готового к финансированию.",
      steps: ["Выделение перспективных целей", "Полевые исследования", "Бурение и QA/QC", "Моделирование ресурсов", "Исследования и ТЭО"],
    },
    services: {
      kicker: "Компетенции",
      title: "На всех этапах проекта.",
      body: "Мы объединяем планирование работ, контроль качества данных и экспертную оценку старших специалистов, уделяя внимание вопросам, от которых зависит проект.",
      cards: [
        ["Стратегия разведки", "Разработка программ для новых и действующих месторождений, картирование, геохимия, геофизика и ранжирование поисковых целей."],
        ["Полевые работы", "Надзор за бурением, геологическое описание керна, спектральный каротаж, проходка канав, опробование и логистика в удалённых районах."],
        ["Данные и QA/QC", "Цифровой сбор полевых данных, облачные базы и проверяемые процедуры обеспечения и контроля качества с учётом международной практики."],
        ["Геологическое моделирование", "Комплексная 3D-интерпретация и моделирование ресурсов в Leapfrog и Micromine с использованием данных разных дисциплин."],
        ["Исследования и ТЭО", "Предварительные концептуальные исследования, предварительная экономическая оценка (PEA), пред-ТЭО и ТЭО, а также управление исследованиями."],
        ["Технический консалтинг", "Комплексная проверка проектов, независимые обзоры, поиск новых проектов и определение приоритетов инвестиционного портфеля."],
      ],
    },
    region: {
      kicker: "Региональный опыт",
      title: "Знание Центральной Азии и международные технические стандарты.",
      body: "Мы помогаем международным инвесторам разобраться в местных требованиях, а владельцам региональных проектов — применять признанные методы, программное обеспечение и независимую экспертную оценку.",
      stats: [["4", "рынка присутствия"], ["3", "рабочих языка"], ["1", "единая команда проекта"]],
      countries: ["Узбекистан", "Казахстан", "Турция", "Саудовская Аравия"],
    },
    team: {
      kicker: "Наша команда",
      title: "Небольшая команда с широким спектром компетенций.",
      body: "Мы подбираем команду под каждый проект. Специалисты остаются вовлечёнными в работу от полевого этапа до представления результатов инвесторам.",
      roles: [
        ["Руководство полевыми работами", "Геологи с опытом работы в удалённых районах, организации буровых программ и решения полевых задач."],
        ["Ресурсы и данные", "Специалисты по моделированию, управлению данными и QA/QC, которые обеспечивают прослеживаемость технических расчётов."],
        ["Координация исследований", "Старшие специалисты, объединяющие геологические, экономические и отчётные материалы со стратегией проекта."],
      ],
      link: "Наша экспертная сеть",
    },
    experts: {
      kicker: "Экспертная сеть",
      title: "Профильная экспертиза в нужный момент.",
      body: "Основная команда привлекает независимых профильных специалистов для экспертной проверки и решения задач конкретного проекта. Это расширяет наши возможности и помогает избежать лишних расходов.",
      cta: "Компетенции экспертов",
    },
    contact: {
      kicker: "Начнём с технического вопроса",
      title: "Какие вопросы требуют уточнения?",
      body: "Мы поможем определить объём работ — от быстрой независимой проверки до полноценной программы разведки или ТЭО.",
      email: "Обсудить проект",
      linkedin: "ACS в LinkedIn",
    },
    footer: "Надёжный технический партнёр в геологоразведке и развитии проектов.",
  },
  uz: {
    nav: { services: "Kompetensiyalar", approach: "Yondashuv", team: "Jamoa", experts: "Mutaxassislar", contact: "Aloqa" },
    hero: {
      eyebrow: "Markaziy Osiyo · Geologik qidiruv",
      title: "Tog‘ jinslari ochilmalaridan TIAgacha.",
      lead: "Biz qidiruvning dastlabki bosqichidagi istiqbolli obyektlarni texnik jihatdan asoslangan, investitsiya jalb qilishga tayyor kon loyihalariga aylantirishga yordam beramiz.",
      primary: "Loyihani muhokama qilish",
      secondary: "Kompetensiyalarimiz",
      proof: "Dala tajribasi. Yetakchi mutaxassislar ishtiroki. Xalqaro standartlar.",
    },
    partnersLabel: "Hamkorlar va hamkorlik qiluvchi tashkilotlar",
    intro: {
      kicker: "Dala tajribasiga ega texnik hamkor",
      title: "Har bir muhim qaror uchun aniq texnik asos.",
      body: "ACS Exploration mintaqani chuqur bilish, dala ishlaridagi amaliy tajriba va xalqaro hisobot standartlarini birlashtiradi. Biz litsenziya egalari, geologik qidiruv kompaniyalari va investorlar bilan istiqbolli obyektlarni aniqlashdan resurslarni baholash va texnik-iqtisodiy asoslashgacha hamkorlik qilamiz.",
      items: [
        ["Yetakchi mutaxassislar ishtiroki", "Dasturni ishlab chiqqan mutaxassislar dala ishlari, ma’lumotlar tahlili va qaror qabul qilish jarayonida bevosita qatnashadi."],
        ["Mintaqani bilish", "O‘zbekiston, Qozog‘iston, Turkiya va Saudiya Arabistonida ishlash bo‘yicha amaliy tajriba."],
        ["Qaror uchun asos", "Texnik materiallar noaniqlikni kamaytiradi, moliyalashtirishga va loyihani rivojlantirishga yordam beradi."],
      ],
    },
    lifecycle: {
      kicker: "To‘liq ish sikli",
      title: "Dastlabki rudalanish belgilaridan moliyalashtirishga tayyor loyihagacha yagona texnik yondashuv.",
      steps: ["Istiqbolli obyektlarni aniqlash", "Dala tadqiqotlari", "Burg‘ilash va QA/QC", "Resurslarni modellashtirish", "Tadqiqotlar va TIA"],
    },
    services: {
      kicker: "Kompetensiyalar",
      title: "Loyihaning barcha bosqichlarida.",
      body: "Ishlarni rejalashtirish, ma’lumotlar sifatini nazorat qilish va yetakchi mutaxassislar bahosini loyiha uchun muhim masalalar atrofida birlashtiramiz.",
      cards: [
        ["Qidiruv strategiyasi", "Yangi va o‘zlashtirilgan konlar uchun qidiruv dasturlarini tuzish, xaritalash, geokimyo, geofizika va qidiruv obyektlarini ustuvorlashtirish."],
        ["Dala ishlari", "Burg‘ilashni nazorat qilish, kernni geologik tavsiflash, spektral karotaj, ariqchalar qazish, namuna olish va olis hududlardagi logistika."],
        ["Ma’lumotlar va QA/QC", "Dala ma’lumotlarini raqamli yig‘ish, bulutli bazalar hamda xalqaro amaliyotga mos, tekshiriladigan sifatni ta’minlash va nazorat qilish tartiblari."],
        ["Geologik modellashtirish", "Turli yo‘nalishlardagi ma’lumotlar asosida Leapfrog va Micromine dasturlarida 3D talqin va resurslarni modellashtirish."],
        ["Tadqiqotlar va TIA", "Dastlabki konseptual tadqiqotlar, dastlabki iqtisodiy baholash (PEA), dastlabki TIA va TIA bosqichlari hamda tadqiqotlarni boshqarish."],
        ["Texnik maslahat", "Loyihalarni kompleks tekshirish, mustaqil baholash, yangi loyihalarni aniqlash va investitsiya portfeli ustuvorliklarini belgilash."],
      ],
    },
    region: {
      kicker: "Mintaqaviy tajriba",
      title: "Markaziy Osiyo bo‘yicha bilim va xalqaro texnik standartlar.",
      body: "Xalqaro investorlarga mahalliy talablarni tushunishda, mintaqadagi loyiha egalariga esa tan olingan usullar, dasturiy ta’minot va mustaqil ekspert bahosidan foydalanishda yordam beramiz.",
      stats: [["4", "faol bozor"], ["3", "ish tili"], ["1", "yagona loyiha jamoasi"]],
      countries: ["O‘zbekiston", "Qozog‘iston", "Turkiya", "Saudiya Arabistoni"],
    },
    team: {
      kicker: "Bizning jamoa",
      title: "Ixcham jamoa, keng texnik salohiyat.",
      body: "Har bir loyiha uchun alohida jamoa tuzamiz. Mutaxassislar dala ishlaridan natijalarni investorlarga taqdim etishgacha jarayonda ishtirok etadi.",
      roles: [
        ["Dala ishlariga rahbarlik", "Olis hududlarda ishlash, burg‘ilash dasturlarini tashkil etish va amaliy masalalarni hal qilish tajribasiga ega geologlar."],
        ["Resurslar va ma’lumotlar", "Modellashtirish, ma’lumotlarni boshqarish va QA/QC bo‘yicha mutaxassislar texnik hisob-kitoblarning tekshirilishini ta’minlaydi."],
        ["Tadqiqotlarni muvofiqlashtirish", "Yetakchi mutaxassislar geologiya, iqtisodiyot va hisobotlarni loyiha strategiyasi bilan uyg‘unlashtiradi."],
      ],
      link: "Ekspertlar tarmog‘imiz",
    },
    experts: {
      kicker: "Ekspertlar tarmog‘i",
      title: "Kerakli paytda tegishli ekspertiza.",
      body: "Asosiy jamoa mustaqil ekspertlarni tekshiruv va loyihaga xos vazifalar uchun jalb qiladi. Bu ortiqcha xarajatlarsiz imkoniyatlarni kengaytiradi.",
      cta: "Ekspertlar kompetensiyalari",
    },
    contact: {
      kicker: "Texnik savoldan boshlaymiz",
      title: "Qaysi masalalar aniqlashtirilishi kerak?",
      body: "Tezkor mustaqil tekshiruvdan to‘liq qidiruv dasturi yoki TIAgacha bo‘lgan ishlar ko‘lamini belgilashga yordam beramiz.",
      email: "Loyihani muhokama qilish",
      linkedin: "ACS LinkedIn sahifasi",
    },
    footer: "Geologik qidiruv va loyihalarni rivojlantirish bo‘yicha ishonchli texnik hamkor.",
  },
};

export type SiteContent = (typeof content)[Lang];
