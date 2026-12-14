"use client";

import Link from "next/link";
import { useState } from "react";
import { SiteHeader, Brand } from "@/components/site-header";
import { content, Lang } from "@/lib/content";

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
    title: "Глубокая экспертиза без лишних уровней.",
    lead: "ACS объединяет старших специалистов для peer review, специализированных исследований и ключевых решений. Экспертная сеть формируется вокруг задачи, а не фиксированной корпоративной иерархии.",
    sectorsTitle: "Профильные компетенции",
    sectors: [
      ["Геология ресурсов", "Оценка минеральных ресурсов, доменирование, геостатистика и отчётность по CRIRSCO."],
      ["Геофизика и геохимия", "Проектирование, интерпретация и интеграция данных в ранжированные цели."],
      ["Геотехника и гидрогеология", "Раннее выявление рисков и исходные данные для проектных исследований."],
      ["Металлургия и лаборатории", "Стратегия испытаний, координация лабораторий, протоколы опробования и проверка качества."],
      ["Экономика исследований", "Технические данные для scoping, PEA, пред-ТЭО и ТЭО."],
      ["Независимая проверка", "Peer review, due diligence, технический аудит и коммуникация рисков инвесторам."],
    ],
    methodKicker: "Как работает сеть",
    methodTitle: "Прозрачная линия от фактов к решению.",
    method: [
      ["Определяем", "Формулируем решение, пробелы в данных и точный объём экспертной работы."],
      ["Собираем", "Подключаем нужные дисциплины с чёткой ответственностью."],
      ["Проверяем", "Независимый peer review тестирует допущения, методы и существенные риски."],
      ["Интегрируем", "Объединяем выводы в единую техническую рекомендацию."],
    ],
    cta: "Соберём правильную техническую команду для вашего следующего решения.",
    button: "Обсудить объём работ",
    back: "Вернуться к обзору",
  },
  uz: {
    eyebrow: "Mustaqil ekspertiza",
    title: "Ortiqcha bosqichlarsiz chuqur ekspertiza.",
    lead: "ACS peer review, maxsus tadqiqotlar va muhim loyiha qarorlari uchun tajribali mutaxassislarni birlashtiradi. Tarmoq qat’iy korporativ tuzilma emas, vazifa atrofida shakllanadi.",
    sectorsTitle: "Maxsus yo‘nalishlar",
    sectors: [
      ["Resurs geologiyasi", "Mineral resurslarni baholash, domenlash, geostatistika va CRIRSCO hisobotlari."],
      ["Geofizika va geokimyo", "Tadqiqot dizayni, talqin va maqsadlarni ustuvorlashtirish."],
      ["Geotexnika va gidrogeologiya", "Xatarlarni erta aniqlash va loyiha tadqiqotlari uchun ma’lumotlar."],
      ["Metallurgiya va laboratoriyalar", "Sinov strategiyasi, laboratoriya muvofiqlashtiruvi va sifat nazorati."],
      ["Tadqiqot iqtisodiyoti", "Scoping, PEA, pre-feasibility va feasibility qarorlari uchun texnik ma’lumot."],
      ["Mustaqil tekshiruv", "Peer review, due diligence, texnik audit va investorlar uchun xatarlar tahlili."],
    ],
    methodKicker: "Tarmoq qanday ishlaydi",
    methodTitle: "Dalildan qarorgacha shaffof yo‘l.",
    method: [
      ["Aniqlash", "Qaror, ma’lumot bo‘shliqlari va ekspert ishining aniq hajmini belgilaymiz."],
      ["Jamoa tuzish", "Kerakli yo‘nalishlarni aniq mas’uliyat bilan birlashtiramiz."],
      ["Tekshirish", "Mustaqil peer review taxminlar, usullar va muhim xatarlarni sinaydi."],
      ["Integratsiya", "Natijalarni yagona texnik tavsiyaga birlashtiramiz."],
    ],
    cta: "Keyingi qaroringiz uchun to‘g‘ri texnik jamoani tuzamiz.",
    button: "Ish hajmini muhokama qilish",
    back: "Umumiy sahifaga qaytish",
  },
};

export default function ExpertsPage() {
  const [lang, setLang] = useState<Lang>("en");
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
      <footer className="footer"><div className="shell footer-top"><Brand /><p>{base.footer}</p><Link href="/">{t.back}</Link></div></footer>
    </main>
  );
}
