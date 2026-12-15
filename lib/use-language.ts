"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "@/lib/content";

const key = "acs-language";
const event = "acs-language-change";
let fallback: Lang = "en";

function readLanguage(): Lang {
  try {
    const saved = window.localStorage.getItem(key);
    return saved === "en" || saved === "ru" || saved === "uz" ? saved : fallback;
  } catch {
    return fallback;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(event, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(event, callback);
  };
}

function setLanguage(lang: Lang) {
  fallback = lang;
  try { window.localStorage.setItem(key, lang); } catch { /* Storage may be disabled. */ }
  window.dispatchEvent(new Event(event));
}

export function useLanguage() {
  const lang = useSyncExternalStore(subscribe, readLanguage, () => "en" as const);
  return [lang, setLanguage] as const;
}
