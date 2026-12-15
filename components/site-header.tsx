"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Lang, languages, SiteContent } from "@/lib/content";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="ACS Exploration home">
      <Image className="brand-light-bg" src="/images/acs-logo.png" alt="" width={875} height={410} unoptimized />
      <Image className="brand-dark-bg" src="/images/acs-logo-light.png" alt="" width={875} height={410} unoptimized />
    </Link>
  );
}

export function SiteHeader({ lang, setLang, nav, compact = false }: {
  lang: Lang;
  setLang: (lang: Lang) => void;
  nav: SiteContent["nav"];
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const prefix = compact ? "/" : "";
  return (
    <header className={`site-header ${compact ? "compact" : ""}`}>
      <Brand />
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={{ en: "Toggle navigation", ru: "Открыть или закрыть меню", uz: "Menyuni ochish yoki yopish" }[lang]}>
        <span /><span />
      </button>
      <div className={`nav-wrap ${open ? "open" : ""}`}>
        <nav aria-label={{ en: "Primary navigation", ru: "Основная навигация", uz: "Asosiy navigatsiya" }[lang]}>
          <a href={`${prefix}#services`} onClick={() => setOpen(false)}>{nav.services}</a>
          <a href={`${prefix}#approach`} onClick={() => setOpen(false)}>{nav.approach}</a>
          <a href={`${prefix}#team`} onClick={() => setOpen(false)}>{nav.team}</a>
          <Link href="/experts" onClick={() => setOpen(false)}>{nav.experts}</Link>
          <a href={`${prefix}#contact`} onClick={() => setOpen(false)}>{nav.contact}</a>
        </nav>
        <div className="language-switcher" aria-label={{ en: "Language", ru: "Язык", uz: "Til" }[lang]}>
          {languages.map((item) => (
            <button key={item.code} onClick={() => setLang(item.code)} className={lang === item.code ? "active" : ""} aria-label={item.label} aria-pressed={lang === item.code}>
              {item.short}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
