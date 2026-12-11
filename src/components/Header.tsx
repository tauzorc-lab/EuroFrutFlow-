// "use client": the header has interactive parts (language buttons, mobile menu)
"use client";

//Import the Plus Jakarta Sans font from Google Fonts
import { Plus_Jakarta_Sans } from "next/font/google";

// useState: remembers whether the mobile menu is open
import { useState } from "react";
// Icons: "☰" (open menu) and "X" (close menu)
import { Menu, X } from "lucide-react";
// Animation library (green dot sliding between languages)
import { motion } from "motion/react";
// Current language, function to change it and texts
import { useLanguage } from "@/i18n/useLanguage";
import { withBasePath } from "@/lib/basePath";
// List of languages: ["pt", "en", "es"]
import { languages } from "@/i18n/translations";

// Font of the header
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

// WhatsApp Web link (number set in src/lib/whatsapp.ts)
import { WHATSAPP_URL, newTabProps } from "@/lib/whatsapp";

// Link targets, in the same order as the link labels in translations.ts:
// O grupo -> institutional timeline, Produtos -> catalog, Qualidade -> operational standard,
// Sou Produtor -> commercial contact block (there is no growers section yet),
// Contato -> WhatsApp Web
const linkHrefs = ["#o-grupo", "#produtos", "#qualidade", "#mesa-comercial", WHATSAPP_URL];

// External links (not "#" anchors) open in a new tab
const linkProps = (href: string) => (href.startsWith("#") ? {} : newTabProps);

//Create a header component with a logo and navigation links
// Mobile-first: base classes are for phones, "lg:" classes keep the original desktop layout.
export default function Header() {
  // Selected language + texts in that language
  const { lang, setLang, t } = useLanguage();
  // Mobile menu open/closed
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    //Create a header class with flexbox to align items horizontally and space them out
    // "relative": reference point for the mobile dropdown menu (absolute) below
    <header className={`${jakarta.className} relative flex justify-between items-center w-full h-[72px] pl-4 pr-4 lg:h-[96px] lg:pl-[38px] lg:pr-[53px] text-[#14261C]`}>
      {/*Create a div for the logo*/}
      {/* flex-1 on the logo and on the language box keeps the nav exactly in the middle */}
      <div className="flex-1 flex items-center">
        {/* Logo links to the home page; aria-label is the name read by screen readers */}
        <a href={withBasePath("/")} aria-label={t.header.homeAria} className="block">
          <img src={withBasePath("/images/logo-eurofrutflow.svg")} alt={t.header.logoAlt} className="block h-[44px] lg:h-[62px] w-auto" />
        </a>
      </div>

      {/*Desktop navigation (hidden on phones)*/}
      {/* Labels come from translations.ts, targets from linkHrefs (same order) */}
      <nav className="hidden lg:flex gap-[44px] text-[19px] font-medium leading-[28px]">
        {t.header.links.map((label, index) => (
          <a key={label} href={linkHrefs[index]} {...linkProps(linkHrefs[index])}>{label}</a>
        ))}
      </nav>

      {/*Language selector + mobile menu button*/}
      <div className="flex-1 flex justify-end items-center gap-2">
        {/* role="group" + aria-label: screen readers announce these buttons as one group */}
        <div
          role="group"
          aria-label={t.header.languageAria}
          className="flex items-center justify-center gap-[18px] lg:gap-[22px] h-[34px] lg:h-[40px] px-[18px] lg:px-[22px] rounded-full border-2 border-[#E2E0D6] text-[13px] leading-[18px] lg:text-[16px] lg:leading-[22px]"
        >
          {/* One button per language: PT EN ES.
              The texts are centered in the pill (same padding on both sides) and never move.
              The gaps and the padding leave room for the green dot before any language. */}
          {languages.map((item) => (
            <span key={item} className="flex items-center">
              <span className="relative flex items-center">
                {/* Green dot: just to the left of the selected language.
                    "absolute" = it takes no space, so the texts stay in place;
                    layoutId makes it slide smoothly to the new language */}
                {lang === item && (
                  <span className="absolute inset-y-0 right-full mr-[3px] flex items-center" aria-hidden="true">
                    <motion.span
                      layoutId="language-dot"
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      className="block w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-[#0A9467]"
                    />
                  </span>
                )}
                {/* aria-pressed tells screen readers which language is selected.
                    Selected language: dark text; others: gray, dark on hover */}
                <button
                  type="button"
                  onClick={() => setLang(item)}
                  aria-pressed={lang === item}
                  className={`font-semibold transition-colors cursor-pointer ${lang === item ? "text-[#14261C]" : "text-gray-400 hover:text-[#14261C]"}`}>
                  {item.toUpperCase()}
                </button>
              </span>
            </span>
          ))}
        </div>

        {/* Mobile menu button (hidden from 1024px up, where the full nav is visible).
            aria-expanded tells screen readers whether the menu is open */}
        <button
          type="button"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={menuAberto ? t.header.closeMenu : t.header.openMenu}
          aria-expanded={menuAberto}
          className="lg:hidden flex items-center justify-center w-[38px] h-[38px] rounded-full border-2 border-[#E2E0D6] cursor-pointer"
        >
          {menuAberto ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/*Mobile dropdown menu*/}
      {/* Only rendered while open; drops below the header (top-full) over the page.
          Clicking a link closes the menu */}
      {menuAberto && (
        <nav className="lg:hidden absolute top-full left-0 right-0 z-50 flex flex-col px-4 pb-4 bg-[#FAF9F6] border-b border-[#E2E0D6] shadow-sm text-[17px] font-medium">
          {t.header.links.map((label, index) => (
            <a
              key={label}
              href={linkHrefs[index]}
              {...linkProps(linkHrefs[index])}
              onClick={() => setMenuAberto(false)}
              className="py-3 border-b border-[#EEECE4] last:border-b-0"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
