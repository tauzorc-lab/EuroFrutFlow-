
// "use client": uses scroll animations and the selected language (both run in the browser)
"use client";

// Animation library
import { motion } from "motion/react";
// Texts in the selected language
import { useLanguage } from "@/i18n/useLanguage";

// Year and highlight of each milestone; titles and descriptions come from translations.ts
// destaque: true -> green marker and orange year (the current milestone)
const historia = [
  { ano: "2000" },
  { ano: "2008" },
  { ano: "2016" },
  { ano: "2025 - 2026", destaque: true },
];

// "Trajetória institucional" section: header + vertical timeline with 4 milestones
export default function InstitutionalTimeline() {
  const { t } = useLanguage();

  return (
    // id="o-grupo": target of the "O grupo" link in the header menu
    <section id="o-grupo" className="px-6 py-20 sm:px-8 md:py-24 lg:py-28">
      <div className="mx-auto max-w-[1260px]">

        {/* Header: label, title and intro text (fades in and rises when it enters the screen) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center md:mb-16"
        >
          {/* Green label above the title */}
          <span className="text-base font-bold uppercase tracking-[0.14em] text-[#16805B] sm:text-lg">
            {t.timeline.label}
          </span>

          {/* Section title */}
          <h2 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl lg:text-[56px] text-[#172033]">
            {t.timeline.title}
          </h2>

          {/* Intro text */}
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#758197] md:text-lg">
            {t.timeline.description}
          </p>
        </motion.div>

        {/* Timeline: "relative" is the reference for the vertical line and the markers;
            pl-[58px] leaves room on the left for them */}
        <div className="relative pl-[58px] max-w-[1000px] mx-auto">

          {/* Vertical line: a thin gray bar running from the first to the last marker */}
          <div className="absolute left-[7px] top-[5px] bottom-[8px] w-[2px] bg-[#DCE3EA]" />

          {/* Milestones stacked with 54px between them */}
          <div className="flex flex-col gap-[54px]">
            {historia.map((item, index) => (
              // Each milestone slides in from the right, 0.12s after the previous one
              <motion.div
                key={item.ano}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="relative"
              >
                {/* Marker: circle placed on top of the vertical line.
                    Color: green (highlighted milestone), dark (first one) or gray (others) */}
                <div
                  className={`absolute -left-[58px] top-[6px] w-[16px] h-[16px] rounded-full border-2 border-white ${
                    item.destaque
                      ? "bg-[#168B4B] shadow-[0_0_0_1px_#168B4B]"
                      : index === 0
                      ? "bg-[#172033]"
                      : "bg-[#A0AEC0]"
                  }`}
                />

                {/* Content: year (orange when highlighted), title and description */}
                <span
                  className={`block text-[17px] font-bold mb-[9px] ${
                    item.destaque
                      ? "text-[#E45C35]"
                      : "text-[#526078]"
                  }`}
                >
                  {item.ano}
                </span>

                <h3 className="text-[#202B3C] font-bold text-[21px] leading-[30px]">
                  {t.timeline.items[index].title}
                </h3>

                <p className="text-[#8290A5] text-[18px] leading-[30px] mt-[9px] max-w-[900px]">
                  {t.timeline.items[index].description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
