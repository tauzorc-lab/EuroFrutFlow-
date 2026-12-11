
// "use client": uses scroll animations and the selected language (both run in the browser)
"use client";

// Animation library
import { motion } from "motion/react";
// Texts in the selected language
import { useLanguage } from "@/i18n/useLanguage";

// Numbers of each indicator; labels come from translations.ts
// accent: true -> number shown in orange instead of dark green
const indicators = [
  {
    value: "+15",
  },
  {
    value: "100%",
  },
  {
    value: "+20",
    accent: true,
  },
];

// "Certificações de excelência" section: label, title, text and 3 indicator cards
export default function GlobalPresence() {
  const { t } = useLanguage();

  return (
    // Small space on top (the block sits close to the contact section above), larger at the bottom
    <section className="w-full bg-[#FAF9F6] px-6 pt-4 pb-20 sm:px-8 sm:pt-5 md:pb-24 lg:pt-6 lg:pb-28">
      <div className="mx-auto max-w-[1260px]">
        {/* Centered text block: fades in and rises when it enters the screen */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-5xl flex-col items-center text-center"
        >
          {/* Green label above the title */}
          <span className="text-base font-bold uppercase tracking-[0.14em] text-[#087052] sm:text-lg">
            {t.presence.label}
          </span>

          {/* Section title */}
          <h2 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#193C2B] md:text-5xl lg:text-[56px]">
            {t.presence.title}
          </h2>

          {/* Intro text */}
          <p className="mt-6 max-w-4xl text-base leading-relaxed text-[#7B817B] md:text-lg">
            {t.presence.description}
          </p>
        </motion.div>

        {/* Indicator cards: stacked on phones, 3 side by side from 640px */}
        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 md:mt-16">
          {indicators.map((item, index) => (
            // Each card appears 0.12s after the previous one; rises 4px on hover
            <motion.div
              key={item.value}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="flex min-h-[76px] flex-col items-center justify-center rounded-xl border border-[#EAE7DE] bg-[#F3F1EB] px-4 py-3 transition-transform duration-300 hover:-translate-y-1 sm:min-h-[88px]"
            >
              {/* Big number (orange for the highlighted one) */}
              <span
                className={`text-2xl font-bold leading-none sm:text-3xl lg:text-4xl ${
                  item.accent ? "text-[#E78A35]" : "text-[#193C2B]"
                }`}
              >
                {item.value}
              </span>

              {/* Small label below the number */}
              <span className="mt-2 text-[11px] font-semibold tracking-[0.08em] text-[#85877F] sm:text-xs md:text-sm">
                {t.presence.indicators[index]}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
