// "use client": uses scroll animations and the selected language (both run in the browser)
"use client";

// Animation library
import { motion } from "motion/react";
// Texts in the selected language
import { useLanguage } from "@/i18n/useLanguage";
import { withBasePath } from "@/lib/basePath";
// Google Font loaded through Next.js (downloaded at build time)
import { Plus_Jakarta_Sans } from "next/font/google";

// Font of this section
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

// Number and icon of each step; titles and descriptions come from translations.ts
// (icons are in public/images/icons)
const etapas = [
  { numero: "01", icone: "produtor.svg" },
  { numero: "02", icone: "originacao.svg" },
  { numero: "03", icone: "packing-house.svg" },
  { numero: "04", icone: "distribuicao.svg" },
  { numero: "05", icone: "porto.svg" },
  { numero: "06", icone: "mercado.svg" },
];

// Row of 6 cards right below the Hero showing the path of the fruit:
// Produtor -> Originação -> Packing House -> Distribuição -> Porto -> Mercado
export default function FlowSteps() {
  const { t } = useLanguage();

  return (
    // id="fluxo": target of the "Fluxo de Compra" link in the footer.
    // Outer box: side spacing and space above the cards.
    <div id="fluxo" className={`${jakarta.className} px-6 pt-12 sm:px-8 lg:pt-20`}>
    {/* Card grid: 2 columns on phones, 3 on tablets, 6 (one row) on desktop */}
    <div className="mx-auto grid max-w-[1260px] grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
      {etapas.map((etapa, index) => (
        // Card: fades in and rises 40px when it enters the screen;
        // each card starts 0.1s after the previous one.
        <motion.div
          key={etapa.numero}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="flex flex-col items-center text-center w-full p-[16px] lg:p-[22px] rounded-[22px] lg:rounded-[26px] bg-white border border-[#E2E0D4] shadow-xs"
        >
          {/* Icon inside a light green rounded square.
              alt="": decorative, the step name is written right below */}
          <div className="flex items-center justify-center w-[52px] h-[52px] rounded-[17px] bg-[#ECFDF5]">
            <img src={withBasePath(`/images/icons/${etapa.icone}`)} alt="" className="w-6 h-6" />
          </div>
          {/* "ETAPA 01" in orange */}
          <span className="mt-[17px] font-bold text-[13px] leading-[18px] lg:text-[14px] lg:leading-[20px] tracking-[0.6px] text-[#E37A24]">
            {t.flow.stepLabel} {etapa.numero}
          </span>
          {/* Step name */}
          <h3 className="mt-[4px] font-bold text-[16px] leading-[23px] lg:text-[19px] lg:leading-[27px] text-[#14261C]">
            {t.flow.steps[index].title}
          </h3>
          {/* Short description */}
          <p className="mt-[4px] font-normal text-[14px] leading-[20px] lg:text-[16px] lg:leading-[23px] text-[#68706B]">
            {t.flow.steps[index].description}
          </p>
        </motion.div>
      ))}
    </div>
    </div>
  );
}
