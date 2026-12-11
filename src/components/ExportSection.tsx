// "use client": uses scroll animations and the selected language (both run in the browser)
"use client";

// Animation library
import { motion } from "motion/react";
// Texts in the selected language
import { useLanguage } from "@/i18n/useLanguage";
import { withBasePath } from "@/lib/basePath";

// Fixed parts of the lists; all texts come from translations.ts
// Icons of the 3 steps (Origem, Rota logística, Mercados), in the same order as the texts
const stepIcons = ["◎", "↗", "◉"];
// Certification names (brand names, same in every language), in the same order as the certifications
const certificationNames = ["GlobalG.A.P.", "BRCGS Grade AA", "GRASP Audit"];

// Dark green block "Frutas brasileiras para o mercado global":
// header on top, then two columns (left: brand, crops, steps, advantages;
// right: indicators, ship photo, approved crops). Columns stack on phones and tablets.
export default function ExportSection() {
  const { t } = useLanguage();

  return (
    // Outer area: small margins around the dark rounded block
    <section className="px-3 py-3 md:px-5">
      <div className="mx-auto max-w-[1500px]">
        {/* Dark rounded block; inner spacing grows with the screen size */}
        <div className="relative overflow-hidden rounded-[28px] bg-[#10291D] px-6 py-20 text-white md:rounded-[34px] md:px-12 md:py-24 lg:px-16 lg:py-28">

          {/* Header: pill badge + title (fades in and rises when it enters the screen) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-14 max-w-[1260px] text-center md:mb-16"
          >
            <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-5 py-2 font-medium uppercase tracking-[0.16em] text-[#7BD6A3] text-sm md:text-base">
              {t.export.badge}
            </span>

            {/* Title on one line from 1024px. The size follows the screen width
                (4.5vw, at most 64px) so the whole sentence always fits;
                on phones and tablets it wraps naturally */}
            <h2 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl lg:text-[min(4.5vw,64px)]">
              {t.export.titleLine1} {t.export.titleLine2}
            </h2>
          </motion.div>

          {/* Main content: one column on phones/tablets, two columns from 1024px */}
          <div className="mx-auto grid max-w-[1260px] items-stretch gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">

            {/* Left column: slides in from the left */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              {/* Brand pill: EuroFrut symbol + "EUROFRUT / GRUPO" */}
              <div className="mb-9 inline-flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-3">
                <img
                  src={withBasePath("/favicon.ico")}
                  alt="" // decorative: "EUROFRUT GRUPO" is written right next to it
                  className="h-9 w-9 object-contain md:h-11 md:w-11"
                />

                <div className="leading-none">
                  <p className="text-lg font-bold tracking-wide text-[#8CCB91] md:text-xl">
                    EUROFRUT
                  </p>
                  <p className="mt-1.5 text-[11px] tracking-[0.2em] text-white/70 md:text-xs">
                    {t.export.group}
                  </p>
                </div>
              </div>

              {/* Export crops: orange label + light green pills (wrap to new lines when needed) */}
              <div className="mb-9">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.15em] text-[#F47732] md:text-base">
                  {t.export.culturesLabel}
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {t.export.cultures.map((culture) => (
                    <span
                      key={culture}
                      className="rounded-full bg-[#C8E9B9] px-4 py-2 text-sm font-bold tracking-wide text-[#244A32] md:px-5 md:text-base"
                    >
                      {culture}
                    </span>
                  ))}
                </div>
              </div>

              {/* Steps (Origem, Rota logística, Mercados): orange icon square + title + description */}
              <div className="mb-10 space-y-6">
                {t.export.steps.map((step, index) => (
                  <div key={step.title} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F15A24] text-xl font-semibold text-white md:h-14 md:w-14 md:text-2xl">
                      {stepIcons[index]}
                    </div>

                    <div className="pt-0.5">
                      <p className="mb-1.5 text-lg font-bold text-[#F47732] md:text-xl">
                        {step.title}
                      </p>

                      <p className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Advantages: 4 light cards with a green check (1 column on phones, 2 from 640px).
                  Top row: green check + title, side by side and vertically centered.
                  Below: the description using the full width of the card
                  (so it does not get squeezed into a narrow column next to the check).
                  mt-auto pushes them to the bottom of the column; they rise 4px on hover */}
              <div className="mt-auto grid grid-cols-1 gap-3 sm:grid-cols-2">
                {t.export.advantages.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl bg-[#F5F6F0] p-5 text-[#1D3528] transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#6C9E2E] text-sm font-bold text-white md:h-8 md:w-8 md:text-base">
                        ✓
                      </span>

                      <p className="text-base font-bold leading-snug md:text-lg">
                        {item.title}
                      </p>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#657166] md:text-base">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right column: slides in from the right */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              {/* Indicators: "Atacado Nacional" and "Exportação Ativa" (with an orange dot) side by side */}
              <div className="mb-7 grid grid-cols-2 gap-2 rounded-xl bg-[#0B2117] p-2">
                <div className="flex items-center justify-center rounded-lg bg-white/5 px-3 py-4 text-center text-base text-white/70 md:text-lg">
                  {t.export.domesticWholesale}
                </div>

                <div className="flex items-center justify-center gap-2 rounded-lg bg-[#285B3D] px-3 py-4 text-center text-base font-semibold text-white md:text-lg">
                  <span className="h-2 w-2 rounded-full bg-[#F9A33B]" />
                  {t.export.activeExport}
                </div>
              </div>

              {/* Export photo: 290px tall on phones, 360px from 768px */}
              <div className="relative mb-6 h-[290px] overflow-hidden rounded-2xl border border-[#28603F] bg-[#183D2A] md:h-[360px]">
                {/* Photo used as a CSS background, with a dark gradient at the bottom;
                    zooms in slowly on hover */}
                <div
                  // CSS background images have no alt, so role="img" + aria-label describe it
                  role="img"
                  aria-label={t.export.shipImageAlt}
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(10,35,23,0.05) 15%, rgba(10,35,23,0.8) 100%), url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1400&q=85')",
                  }}
                />

                {/* Tags over the photo (top-left corner) */}
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#477653] bg-[#123D29] px-4 py-2 text-sm font-bold tracking-wide text-[#E1F0DC] shadow-lg md:text-base">
                    {t.export.coldChain}
                  </span>

                  <span className="rounded-full border border-[#477653] bg-[#123D29] px-4 py-2 text-sm font-semibold text-white shadow-lg md:text-base">
                    {t.export.regularRoutes}
                  </span>
                </div>

                {/* Season badge (bottom-right on phones to avoid covering the tags, top-right from 640px) */}
                <span className="absolute bottom-4 right-4 sm:bottom-auto sm:top-4 rounded-md bg-[#F39A2F] px-3 py-1.5 text-sm font-bold tracking-wide text-[#44280C] md:text-base">
                  {t.export.season}
                </span>
              </div>

              {/* Crops approved for foreign trade: 3 cards (stacked on phones, side by side from 640px) */}
              <div className="mt-5">
                <h3 className="mb-5 text-center text-lg font-bold uppercase tracking-wide text-[#D0DDCE] md:text-xl">
                  {t.export.certifiedTitle}
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {t.export.certifications.map((item, index) => (
                    <div
                      key={item.name}
                      className="min-h-[220px] rounded-xl border border-[#28543A] bg-[#163B29] p-5 transition-colors duration-300 hover:bg-[#1B4932]"
                    >
                      {/* Product name, grade, packaging and (pushed to the bottom with mt-auto)
                          the certification tag */}
                      <div className="flex min-h-[180px] h-full flex-col">
                        <p className="mb-3 text-sm font-bold leading-relaxed text-[#E69A38] md:text-base">
                          {item.name}
                        </p>

                        <p className="text-base font-semibold text-white md:text-lg">
                          {item.title}
                        </p>

                        <p className="mt-1.5 text-sm text-white/60 md:text-base">
                          {item.detail}
                        </p>

                        <span className="mt-auto inline-block w-fit rounded-md bg-[#285C3E] px-2.5 py-1.5 text-xs font-medium text-[#C9E4CC] md:text-sm">
                          {certificationNames[index]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
