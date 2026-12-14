"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Lang, languages, SiteContent } from "@/lib/content";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="ACS Exploration home">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span className="brand-copy"><b>ACS</b><em>EXPLORATION</em></span>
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
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
        <span /><span />
      </button>
      <div className={`nav-wrap ${open ? "open" : ""}`}>
        <nav aria-label="Primary navigation">
          <a href={`${prefix}#services`} onClick={() => setOpen(false)}>{nav.services}</a>
          <a href={`${prefix}#approach`} onClick={() => setOpen(false)}>{nav.approach}</a>
          <a href={`${prefix}#team`} onClick={() => setOpen(false)}>{nav.team}</a>
          <Link href="/experts" onClick={() => setOpen(false)}>{nav.experts}</Link>
          <a href={`${prefix}#contact`} onClick={() => setOpen(false)}>{nav.contact}</a>
        </nav>
        <div className="language-switcher" aria-label="Language">
          {languages.map((item) => (
            <button key={item.code} onClick={() => setLang(item.code)} className={lang === item.code ? "active" : ""} aria-label={item.label}>
              {item.short}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
