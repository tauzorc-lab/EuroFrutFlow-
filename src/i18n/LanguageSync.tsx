// "use client": this component runs in the browser, because it changes the
// document (title, lang) — something the server cannot do after the page loads.
"use client";

import { useEffect } from "react";
import { useLanguage } from "./useLanguage";
import { htmlLang } from "./translations";

// Keeps the page "head" in the selected language:
// - <html lang="...">: screen readers use it to pick the right pronunciation
// - <title>: browser tab and the first thing a screen reader announces
// - <meta name="description">
// Renders nothing on screen.
export default function LanguageSync() {
  // Current language ("pt" | "en" | "es") and the texts in that language
  const { lang, t } = useLanguage();

  // Runs after every render in which the language changed
  useEffect(() => {
    // <html lang="pt-BR" | "en" | "es">
    document.documentElement.lang = htmlLang[lang];
    // Browser tab title
    document.title = t.meta.title;
    // Search result description (the "?." skips it if the tag does not exist)
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t.meta.description);
  }, [lang, t]);

  // Nothing to show on the page
  return null;
}
