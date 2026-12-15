"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/lib/use-language";
import { SiteHeader, Brand } from "@/components/site-header";
import { FieldPhotos, PhotoCredits } from "@/components/field-photos";
import { content, partners } from "@/lib/content";

const Arrow = () => <span className="button-icon" aria-hidden="true">↗</span>;

export default function Home() {
  const [lang, setLang] = useLanguage();
  const t = content[lang];

  return (
    <main>
      <section className="hero" id="top">
        <SiteHeader lang={lang} setLang={setLang} nav={t.nav} />
        <div className="hero-media" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content shell">
          <p className="eyebrow light">{t.hero.eyebrow}</p>
          <h1>{t.hero.title}</h1>
          <p className="hero-lead">{t.hero.lead}</p>
          <div className="hero-actions">
            <a className="button primary" href="#contact">{t.hero.primary}<Arrow /></a>
            <a className="button ghost" href="#services">{t.hero.secondary}</a>
          </div>
        </div>
        <div className="hero-foot shell">
          <span>{t.hero.proof}</span>
          <span className="scroll-cue"><i /> {{ en: "Scroll", ru: "Прокрутить", uz: "Pastga" }[lang]}</span>
        </div>
      </section>

      <section className="partners section-tight" aria-label={t.partnersLabel}>
        <div className="shell partners-inner">
          <p>{t.partnersLabel}</p>
          <ul className="partner-list" role="list">
            {partners.map(({ name, file, width, height, dark }) => (
              <li key={file} className={dark ? "partner-logo partner-logo-dark" : "partner-logo"}>
                <Image
                  alt={name}
                  src={`/partners/${file}`}
                  width={width}
                  height={height}
                  unoptimized
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="intro section" id="approach">
        <div className="shell intro-grid">
          <div className="section-heading sticky-heading">
            <p className="eyebrow">{t.intro.kicker}</p>
            <h2>{t.intro.title}</h2>
            <p className="section-lead">{t.intro.body}</p>
          </div>
          <div className="principles">
            {t.intro.items.map(([title, body], index) => (
              <article className="principle" key={title}>
                <span>0{index + 1}</span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FieldPhotos lang={lang} />

      <section className="lifecycle section" aria-labelledby="lifecycle-title">
        <div className="shell">
          <div className="section-heading wide">
            <p className="eyebrow light">{t.lifecycle.kicker}</p>
            <h2 id="lifecycle-title">{t.lifecycle.title}</h2>
          </div>
          <div className="lifecycle-track">
            {t.lifecycle.steps.map((step, index) => (
              <div className="life-step" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span><b>{step}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="shell">
          <div className="section-heading split-heading">
            <div><p className="eyebrow">{t.services.kicker}</p><h2>{t.services.title}</h2></div>
            <p className="section-lead">{t.services.body}</p>
          </div>
          <div className="service-grid">
            {t.services.cards.map(([title, body], index) => (
              <article className="service-card" key={title}>
                <span className="service-index">{String(index + 1).padStart(2, "0")}</span>
                <div className="service-symbol" aria-hidden="true"><i /><i /></div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="region section">
        <div className="region-art" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="shell region-grid">
          <div className="section-heading">
            <p className="eyebrow light">{t.region.kicker}</p>
            <h2>{t.region.title}</h2>
            <p className="section-lead">{t.region.body}</p>
          </div>
          <div className="region-data">
            <div className="stat-grid">
              {t.region.stats.map(([value, label]) => <div key={label}><b>{value}</b><span>{label}</span></div>)}
            </div>
            <div className="country-list">
              {t.region.countries.map((country) => <span key={country}>{country}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="team section" id="team">
        <div className="shell">
          <div className="section-heading split-heading">
            <div><p className="eyebrow">{t.team.kicker}</p><h2>{t.team.title}</h2></div>
            <p className="section-lead">{t.team.body}</p>
          </div>
          <div className="role-grid">
            {t.team.roles.map(([title, body], index) => (
              <article className="role-card" key={title}>
                <div className={`role-icon role-icon-${index + 1}`} aria-hidden="true"><i /><i /><i /></div>
                <h3>{title}</h3><p>{body}</p>
              </article>
            ))}
          </div>
          <Link className="text-link" href="/experts">{t.team.link}<Arrow /></Link>
        </div>
      </section>

      <section className="experts-teaser section">
        <div className="shell experts-box">
          <div>
            <p className="eyebrow light">{t.experts.kicker}</p>
            <h2>{t.experts.title}</h2>
          </div>
          <div><p>{t.experts.body}</p><Link className="button pale" href="/experts">{t.experts.cta}<Arrow /></Link></div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="shell contact-grid">
          <div>
            <p className="eyebrow light">{t.contact.kicker}</p>
            <h2>{t.contact.title}</h2>
          </div>
          <div className="contact-copy">
            <p>{t.contact.body}</p>
            <div className="contact-actions">
              <a className="button primary" href="https://www.linkedin.com/company/acs-exploration/" target="_blank" rel="noreferrer">{t.contact.email}<Arrow /></a>
              <a className="text-link light-link" href="https://www.linkedin.com/company/acs-exploration/" target="_blank" rel="noreferrer">{t.contact.linkedin}</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="shell footer-top"><Brand /><p>{t.footer}</p><a href="#top">{{ en: "Back to top", ru: "Наверх", uz: "Yuqoriga" }[lang]} ↑</a></div>
        <div className="shell footer-bottom"><span>© {new Date().getFullYear()} ACS Exploration</span><PhotoCredits lang={lang} /><span>{{ en: "Central Asia", ru: "Центральная Азия", uz: "Markaziy Osiyo" }[lang]}</span></div>
      </footer>
    </main>
  );
}
