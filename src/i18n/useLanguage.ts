// "use client": the language is chosen and stored in the browser.
"use client";

import { useSyncExternalStore } from "react";
import { isLang, translations, type Lang } from "./translations";

// Shared language state for the whole page.
// Any component that calls useLanguage() re-renders when the language changes.
// The choice is saved in the browser, so it is kept after a page reload.

// Name of the entry in the browser storage (localStorage) that keeps the choice
const STORAGE_KEY = "eurofrut-lang";
// Language used when nothing was chosen yet
const DEFAULT_LANG: Lang = "pt";

// Current language, kept in memory (null = not read from the browser storage yet)
let current: Lang | null = null;
// Functions to call when the language changes (one per component using useLanguage)
const listeners = new Set<() => void>();

// Reads the saved language from the browser; falls back to Portuguese
// if nothing (or something invalid) is saved, or if storage is blocked.
function readStoredLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isLang(saved) ? saved : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

// Current language in the browser (reads the storage only the first time)
function getSnapshot(): Lang {
  if (current === null) current = readStoredLang();
  return current;
}

// On the server there is no saved choice: always render Portuguese first.
function getServerSnapshot(): Lang {
  return DEFAULT_LANG;
}

// Called by React to register a component; returns the function that unregisters it
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// Changes the language: updates memory, saves it in the browser
// and tells every registered component to re-render.
export function setLang(lang: Lang) {
  current = lang;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage blocked (private mode etc.): the language still changes for this visit.
  }
  listeners.forEach((listener) => listener());
}

// Hook used by the components: returns the current language, the function to change it
// and "t", the texts in the current language (e.g. t.hero.badge).
// useSyncExternalStore connects React to the small "store" above.
export function useLanguage() {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { lang, setLang, t: translations[lang] };
}
