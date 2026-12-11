
// "use client": uses a scroll animation and the selected language (both run in the browser)
"use client";

// Animation library
import { motion } from "motion/react";
// Texts in the selected language
import { useLanguage } from "@/i18n/useLanguage";
import { withBasePath } from "@/lib/basePath";

// Link targets, in the same order as the labels in translations.ts
// (Catálogo Safra -> catalog, Fluxo de Compra -> step cards, Mesa Comercial -> opens the email app)
const navigationHrefs = ["#produtos", "#fluxo", "mailto:comercial@eurofruit.com.br"];

// Site footer: dark green rounded block with logo, indicators, links, opening hours and copyright
export default function Footer() {
  const { t } = useLanguage();

  return (
    // Outer area: same light background as the page, small margins around the dark block
    <footer className="w-full bg-[#FAF9F6] px-3 pb-3 pt-10 sm:pt-14 md:px-5 md:pb-5">
      {/* Dark block: fades in and rises when it enters the screen */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-[1500px] overflow-hidden rounded-[28px] bg-[#10271C] px-6 py-9 text-white md:rounded-[34px] md:px-12 md:py-12 lg:px-16 lg:py-14"
      >
        {/* Top row: logo on the left, indicators on the right (stacked on phones) */}
        <div className="flex flex-col items-start justify-between gap-7 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
          {/* Brand: symbol + "EUROFRUT / GRUPO" (links to the top of the page) */}
                    <a href="#" className="inline-flex items-center gap-2.5">
            <img
                src={withBasePath("/favicon.ico")}
                alt="" // decorative: "EUROFRUT GRUPO" is written right next to it
                className="h-12 w-12 object-contain"
            />

            <span className="flex flex-col leading-none">
                <span className="font-serif text-xl font-bold tracking-wide text-[#91C6A0] md:text-2xl">
                EUROFRUT
                </span>
                <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-white/70 md:text-[11px]">
                {t.footer.group}
                </span>
            </span>
            </a>

          {/* Indicators: two small boxes (+1.500 hectares, +3.800 tons).
              On phones they share the full width; from 640px they keep a minimum width */}
          <div className="flex w-full gap-3 sm:w-auto">
            <div className="flex min-w-0 flex-1 flex-col justify-center rounded-xl border border-white/[0.08] bg-white/[0.045] px-3 py-3 sm:min-w-[130px] sm:flex-none">
              <span className="text-xl font-bold text-[#24C96B] sm:text-2xl md:text-3xl">
                {t.footer.hectaresValue}
              </span>
              <span className="mt-1 text-[11px] text-white/65 sm:text-xs md:text-sm">
                {t.footer.hectaresLabel}
              </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-center rounded-xl border border-white/[0.08] bg-white/[0.045] px-3 py-3 sm:min-w-[145px] sm:flex-none">
              <span className="text-xl font-bold text-[#24C96B] sm:text-2xl md:text-3xl">
                {t.footer.tonsValue}
              </span>
              <span className="mt-1 text-[11px] text-white/65 sm:text-xs md:text-sm">
                {t.footer.tonsLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Information: two columns (navigation and B2B operations), stacked on phones */}
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-9 py-9 sm:grid-cols-2 sm:gap-16 sm:py-10">
          {/* Navigation links: labels from translations.ts, targets from navigationHrefs */}
          <div>
            <h3 className="mb-3 text-base font-bold uppercase tracking-wide text-white md:text-lg">
              {t.footer.navTitle}
            </h3>

            <ul className="space-y-2">
              {t.footer.nav.map((label, index) => (
                <li key={navigationHrefs[index]}>
                  <a
                    href={navigationHrefs[index]}
                    className="text-base text-[#9AA9A2] transition-colors duration-200 hover:text-white md:text-lg"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* B2B operations: opening hours, 24h support and sales email */}
          <div>
            <h3 className="mb-3 text-base font-bold uppercase tracking-wide text-white md:text-lg">
              {t.footer.opsTitle}
            </h3>

            <div className="space-y-2 text-base text-[#9AA9A2] md:text-lg">
              <p>{t.footer.hours}</p>
              <p>{t.footer.onCall}</p>
              {/* mailto: opens the visitor's email app with this address filled in */}
              <a
                href="mailto:comercial@eurofruit.com.br"
                className="inline-block font-medium text-[#F0782B] transition-colors hover:text-[#FF9A56]"
              >
                comercial@eurofruit.com.br
              </a>
            </div>
          </div>
        </div>

        {/* Bottom line: copyright and "exclusive channel for businesses" note */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-sm leading-relaxed text-[#788D82] md:text-base">
            {t.footer.copyright}
          </p>

          <p className="mt-2 text-sm leading-relaxed text-[#788D82] md:text-base">
            {t.footer.exclusive}
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
