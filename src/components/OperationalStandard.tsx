// "use client": uses scroll/hover animations and the selected language (both run in the browser)
"use client";

// "Padrão operacional" section: label, title "Qualidade começa antes...", text
// and 6 round icons (Seleção, Padronização, Origem, Conservação, Logística, Regularidade).

import type { ReactNode } from "react";
// Animation library
import { motion } from "motion/react";
// Texts in the selected language
import { useLanguage } from "@/i18n/useLanguage";

// Shape of each item of the icons list
type Step = {
  // Internal identifier (used as React "key")
  id: string;
  // Drawing of the icon (an <svg> element)
  icon: ReactNode;
};

// Settings shared by every icon:
// - 48x48 drawing area
// - "currentColor": the icon takes the text color of its parent (dark green)
// - 48px on phones, 56px from 640px
// - aria-hidden: decorative, the name is written below each icon
const svgProps = {
  viewBox: "0 0 48 48",
  fill: "currentColor",
  className: "h-12 w-12 sm:h-14 sm:w-14",
  "aria-hidden": true as const,
};

/* Round badge with a check mark (used in the Padronização and Regularidade icons).
   cx / cy = position of the badge center inside the icon.
   A white circle around it separates the badge from the drawing behind. */
function CheckBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={10} fill="#fff" />
      <circle cx={cx} cy={cy} r={8} />
      <path
        d={`M${cx - 4} ${cy} l3 3 5-5.5`}
        fill="none"
        stroke="#fff"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

// Icons of each step; labels come from translations.ts
// Each icon is drawn with SVG shapes: <path> (free shape), <circle>, <rect> (rectangle)
const steps: Step[] = [
  {
    id: "selecao",
    icon: (
      <svg {...svgProps}>
        <path d="M20.2 12.6c-1.1-2.6-.5-5.5 1.9-7.6l1.6 1.5c-1.7 1.6-2.1 3.7-1.4 5.8z" />
        <path d="M23.2 11.2c.6-4.1 3.6-6.7 8.2-6.7-.3 4.4-3.5 7.1-8.2 6.7z" />
        <path d="M21.5 13.5c-2-1.3-5-1.8-7.8-.8C8.8 14.4 6.5 19.7 7.5 25.5c1.1 6.2 5 11.5 9.3 11.5 1.7 0 2.9-.9 4.7-.9s3 .9 4.7.9c4.3 0 8.2-5.3 9.3-11.5 1-5.8-1.3-11.1-6.2-12.8-2.8-1-5.8-.5-7.8.8z" />
        <circle cx="31" cy="30" r="10" fill="#fff" />
        <circle cx="31" cy="30" r="6.5" fill="#fff" stroke="currentColor" strokeWidth="3.2" />
        <path d="M36 35l6 6" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        <path d="M36 35l6 6" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "padronizacao",
    icon: (
      <svg {...svgProps}>
        <rect x="8" y="9" width="26" height="33" rx="3" fill="none" stroke="currentColor" strokeWidth="3" />
        <rect x="15" y="5" width="12" height="7" rx="2" />
        {[16, 23, 30].map((y) => (
          <g key={y}>
            <rect x="12.5" y={y} width="5" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path
              d={`M13.6 ${y + 2.6}l1.3 1.3 2.5-2.8`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="20.5" y={y + 1.5} width={y === 30 ? 5 : 9} height="2.2" rx="1.1" />
          </g>
        ))}
        <CheckBadge cx={35} cy={35} />
      </svg>
    ),
  },
  {
    id: "origem",
    icon: (
      <svg {...svgProps}>
        <path d="M9 34h7l-4 10H2z" />
        <path d="M19.5 34h9l2 10h-13z" />
        <path d="M32 34h7l7 10H36z" />
        <path
          d="M24 3c-6.4 0-11.5 4.9-11.5 11.1C12.5 22 24 33 24 33s11.5-11 11.5-18.9C35.5 7.9 30.4 3 24 3z"
          stroke="#fff"
          strokeWidth="2"
        />
        <circle cx="24" cy="14" r="4.2" fill="#fff" />
      </svg>
    ),
  },
  {
    id: "conservacao",
    icon: (
      <svg {...svgProps}>
        <path d="M3 18.5 24 6l21 12.5v4.5L24 10.5 3 23z" />
        <path d="M8 21v21h32V21" fill="none" stroke="currentColor" strokeWidth="3" />
        <rect x="19.5" y="21" width="9" height="8" rx="0.8" />
        <rect x="14" y="30.5" width="9" height="9" rx="0.8" />
        <rect x="25" y="30.5" width="9" height="9" rx="0.8" />
        <path d="M24 21v3M18.5 30.5v3M29.5 30.5v3" stroke="#fff" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "logistica",
    icon: (
      <svg {...svgProps}>
        <path d="M3 16h8M5 22h6M2 28h9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <rect x="13" y="10" width="20" height="23" rx="1.5" />
        <path d="M34.5 16H40l6 7.5V33H34.5z" />
        <path d="M37 18.5h2.8l3.6 4.8H37z" fill="#fff" />
        <circle cx="20" cy="35" r="5" stroke="#fff" strokeWidth="2.2" />
        <circle cx="39" cy="35" r="5" stroke="#fff" strokeWidth="2.2" />
        <circle cx="20" cy="35" r="1.6" fill="#fff" />
        <circle cx="39" cy="35" r="1.6" fill="#fff" />
      </svg>
    ),
  },
  {
    id: "regularidade",
    icon: (
      <svg {...svgProps}>
        <rect x="5" y="9" width="35" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M5 13a4 4 0 0 1 4-4h27a4 4 0 0 1 4 4v5H5z" />
        <rect x="12" y="4" width="4.5" height="9" rx="2.25" stroke="#fff" strokeWidth="1.5" />
        <rect x="28.5" y="4" width="4.5" height="9" rx="2.25" stroke="#fff" strokeWidth="1.5" />
        {[
          [10, 22], [17, 22], [24, 22], [31, 22],
          [10, 28.5], [17, 28.5],
          [10, 35], [17, 35],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="4.5" height="4" rx="0.8" />
        ))}
        <CheckBadge cx={35} cy={35} />
      </svg>
    ),
  },
];

export default function OperationalStandard() {
  const { t } = useLanguage();

  return (
    // id="qualidade": target of the "Qualidade" link in the header menu
    <section id="qualidade" className="w-full bg-[#FAF9F6] px-6 py-20 sm:px-8 md:py-24 lg:py-28">
      {/* Everything centered in one column */}
      <div className="mx-auto flex max-w-[1260px] flex-col items-center text-center">
        {/* Label, title and text appear one after the other (delays 0, 0.1s and 0.2s) */}
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="text-base font-bold uppercase tracking-[0.14em] text-[#1f5c3a] sm:text-lg"
        >
          {t.standard.label}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 max-w-5xl text-4xl font-bold leading-[1.12] tracking-tight text-[#0f172a] sm:text-5xl lg:text-[3.5rem]"
        >
          {/* "block" forces the end of the title ("à sua loja.") onto its own line */}
          {t.standard.titleStart}{" "}
          <span className="block">{t.standard.titleEnd}</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-3xl text-base leading-relaxed text-slate-500 md:text-lg"
        >
          {t.standard.description}
        </motion.p>

        {/* Icons: 3 per row on phones (2 rows), all 6 in one row from 640px */}
        <ul className="mt-14 grid w-full max-w-[900px] grid-cols-3 justify-items-center gap-x-2 gap-y-10 sm:grid-cols-6 sm:gap-x-1 md:mt-16">
          {steps.map((step, index) => (
            // Each icon grows in (scale 0.9 -> 1) slightly after the previous one
            <motion.li
              key={step.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.25 + index * 0.08 }}
              className="flex w-full flex-col items-center gap-4"
            >
              {/* Green circle around the icon: on hover it rises, grows a little
                  (spring animation) and gets a light green background */}
              <motion.div
                whileHover={{ y: -4, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="flex h-[88px] w-[88px] items-center justify-center rounded-full border-[3px] border-[#1f5c3a] bg-transparent text-[#1f5c3a] transition-colors duration-300 hover:bg-[#E9EFE5] sm:h-[100px] sm:w-[100px]"
              >
                {step.icon}
              </motion.div>
              <span className="text-sm font-bold text-[#1f5c3a] sm:text-base lg:text-lg">
                {t.standard.steps[index]}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}