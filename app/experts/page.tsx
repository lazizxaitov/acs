"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/use-language";
import { SiteHeader, Brand } from "@/components/site-header";
import { PhotoCredits } from "@/components/field-photos";
import { content } from "@/lib/content";

const expertContent = {
  en: {
    eyebrow: "Independent expertise",
    title: "Expert depth without unnecessary layers.",
    lead: "ACS brings together senior practitioners for peer review, specialised studies and critical project decisions. The network is configured around the assignment — not around a fixed corporate hierarchy.",
    sectorsTitle: "Specialist capabilities",
    sectors: [
      ["Resource geology", "Mineral resource estimation, domaining, geostatistics and CRIRSCO-aligned reporting."],
      ["Geophysics & geochemistry", "Survey design, interpretation and integration into ranked exploration targets."],
      ["Geotechnical & hydrogeology", "Early risk definition and inputs for study-level design and project planning."],
      ["Metallurgy & laboratories", "Test-work strategy, laboratory coordination, sampling protocols and data quality review."],
      ["Study economics", "Technical inputs for scoping, PEA, pre-feasibility and feasibility decision gates."],
      ["Independent review", "Peer review, due diligence, technical audits and investor-facing risk communication."],
    ],
    methodKicker: "How the network works",
    methodTitle: "A transparent line from evidence to decision.",
    method: [
      ["Define", "We frame the decision, evidence gaps and exact specialist scope."],
      ["Assemble", "We bring in the disciplines the project needs, with clear accountability."],
      ["Challenge", "Independent peer review tests assumptions, methods and material risks."],
      ["Integrate", "Findings are resolved into one coherent technical recommendation."],
    ],
    cta: "Build the right technical team for your next decision.",
    button: "Discuss the scope",
    back: "Back to overview",
  },
  ru: {
    eyebrow: "Независимая экспертиза",
    title: "Опыт профильных специалистов для сложных решений.",
    lead: "ACS объединяет опытных специалистов для независимой экспертной оценки, специализированных исследований и подготовки важных проектных решений. Состав экспертной сети определяется задачами каждого проекта.",
    sectorsTitle: "Профильные компетенции",
    sectors: [
      ["Геология ресурсов", "Оценка минеральных ресурсов, выделение геологических доменов, геостатистика и подготовка отчётности по принципам CRIRSCO."],
      ["Геофизика и геохимия", "Проектирование исследований, интерпретация результатов и их объединение для ранжирования поисковых целей."],
      ["Геотехника и гидрогеология", "Раннее выявление рисков и подготовка исходных данных для проектирования и планирования работ."],
      ["Металлургия и лаборатории", "Планирование испытаний, координация лабораторий, протоколы опробования и проверка качества данных."],
      ["Экономика проектов", "Технические материалы для концептуальных исследований, PEA, пред-ТЭО и ТЭО."],
      ["Независимая проверка", "Экспертная оценка, комплексная проверка проектов, технический аудит и разъяснение рисков инвесторам."],
    ],
    methodKicker: "Как работает сеть",
    methodTitle: "От исходных данных к обоснованному решению.",
    method: [
      ["Определяем задачу", "Уточняем, какое решение требуется, каких данных не хватает и какие специалисты нужны."],
      ["Формируем команду", "Привлекаем специалистов нужных направлений и закрепляем ответственность за результат."],
      ["Проверяем", "Независимые эксперты проверяют допущения, методы и существенные риски."],
      ["Объединяем выводы", "Формируем единую техническую рекомендацию на основе результатов проверки."],
    ],
    cta: "Подберём техническую команду для вашего проекта.",
    button: "Обсудить объём работ",
    back: "Вернуться к обзору",
  },
  uz: {
    eyebrow: "Mustaqil ekspertiza",
    title: "Murakkab qarorlar uchun tajribali mutaxassislar.",
    lead: "ACS mustaqil baholash, maxsus tadqiqotlar va muhim loyiha qarorlari uchun tajribali mutaxassislarni birlashtiradi. Ekspertlar tarkibi har bir loyihaning vazifalariga qarab shakllantiriladi.",
    sectorsTitle: "Mutaxassislik yo‘nalishlari",
    sectors: [
      ["Resurslar geologiyasi", "Mineral resurslarni baholash, geologik domenlarni ajratish, geostatistika va CRIRSCO tamoyillari asosida hisobot tayyorlash."],
      ["Geofizika va geokimyo", "Tadqiqotlarni rejalashtirish, natijalarni talqin qilish va qidiruv obyektlarini ustuvorlik bo‘yicha saralash."],
      ["Geotexnika va gidrogeologiya", "Xatarlarni erta aniqlash hamda loyihalash va rejalashtirish uchun boshlang‘ich ma’lumotlarni tayyorlash."],
      ["Metallurgiya va laboratoriyalar", "Sinovlarni rejalashtirish, laboratoriyalar ishini muvofiqlashtirish, namuna olish tartiblari va ma’lumotlar sifatini tekshirish."],
      ["Loyihalar iqtisodiyoti", "Konseptual tadqiqotlar, PEA, dastlabki TIA va TIA bo‘yicha qarorlar uchun texnik ma’lumotlar."],
      ["Mustaqil tekshiruv", "Ekspert bahosi, loyihalarni kompleks tekshirish, texnik audit va xatarlarni investorlarga tushuntirish."],
    ],
    methodKicker: "Tarmoq qanday ishlaydi",
    methodTitle: "Ma’lumotlardan asoslangan qarorgacha.",
    method: [
      ["Vazifani belgilaymiz", "Qanday qaror kerakligini, qaysi ma’lumotlar yetishmasligini va qanday mutaxassislar zarurligini aniqlaymiz."],
      ["Jamoa tuzamiz", "Kerakli yo‘nalishdagi mutaxassislarni jalb qilib, mas’uliyatni aniq taqsimlaymiz."],
      ["Tekshiramiz", "Mustaqil ekspertlar taxminlar, usullar va muhim xatarlarni tekshiradi."],
      ["Xulosalarni birlashtiramiz", "Tekshiruv natijalari asosida yagona texnik tavsiya tayyorlaymiz."],
    ],
    cta: "Loyihangiz uchun texnik jamoani tanlaymiz.",
    button: "Ish hajmini muhokama qilish",
    back: "Umumiy sahifaga qaytish",
  },
};

export default function ExpertsPage() {
  const [lang, setLang] = useLanguage();
  const base = content[lang];
  const t = expertContent[lang];
  return (
    <main className="experts-page">
      <section className="experts-hero">
        <SiteHeader compact lang={lang} setLang={setLang} nav={base.nav} />
        <div className="experts-contours" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="shell experts-hero-content">
          <Link href="/" className="back-link">← {t.back}</Link>
          <p className="eyebrow light">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
        </div>
      </section>
      <section className="section expert-sectors">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">{base.nav.experts}</p><h2>{t.sectorsTitle}</h2></div>
          <div className="expert-grid">
            {t.sectors.map(([title, body], index) => (
              <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="section expert-method">
        <div className="shell">
          <div className="section-heading wide"><p className="eyebrow light">{t.methodKicker}</p><h2>{t.methodTitle}</h2></div>
          <div className="method-grid">
            {t.method.map(([title, body], index) => (
              <article key={title}><b>{index + 1}</b><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="expert-cta section">
        <div className="shell"><h2>{t.cta}</h2><a className="button primary" href="https://www.linkedin.com/company/acs-exploration/" target="_blank" rel="noreferrer">{t.button}<span className="button-icon">↗</span></a></div>
      </section>
      <footer className="footer"><div className="shell footer-top"><Brand /><p>{base.footer}</p><Link href="/">{t.back}</Link></div><div className="shell footer-bottom"><PhotoCredits lang={lang} /></div></footer>
    </main>
  );
}
