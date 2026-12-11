// Root layout: the HTML "frame" (<html> and <body>) shared by every page of the site.
// Anything placed here appears on all pages.
import type { Metadata } from "next";
// Global styles (Tailwind CSS + base colors and fonts)
import "./globals.css";
// All site texts in PT / EN / ES
import { translations } from "@/i18n/translations";
// Invisible component that keeps the tab title, description and <html lang> in the chosen language
import LanguageSync from "@/i18n/LanguageSync";
// Floating "back to top" button (bottom-right corner)
import BackToTop from "@/components/BackToTop";

// Title and description shown in the browser tab, in search results (Google)
// and read by screen readers when the page opens.
// Texts live in src/i18n/translations.ts (meta). This is the Portuguese version,
// sent by the server; <LanguageSync /> switches it when the visitor picks EN or ES.
export const metadata: Metadata = {
  title: {
    // Title of the home page
    default: translations.pt.meta.title,
    // Future pages only set their own name: title: "Contato" -> "Contato | Grupo EuroFrut"
    template: "%s | Grupo EuroFrut",
  },
  // Up to ~155 characters so Google does not cut it off
  description: translations.pt.meta.description,
  // Name used when the site is saved as an app / shortcut
  applicationName: "Grupo EuroFrut",
};

// "children" is the content of the current page (src/app/page.tsx)
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // lang="pt-BR": the page starts in Portuguese (LanguageSync updates it on language change).
    // scroll-smooth: anchor links (#produtos, #mesa-comercial...) slide instead of jumping;
    // motion-reduce:scroll-auto turns the sliding off for people who asked their system for less motion.
    <html
      lang="pt-BR"
      className="h-full antialiased scroll-smooth motion-reduce:scroll-auto"
      data-scroll-behavior="smooth"
    >
      {/* min-h-full + flex-col: the body fills at least the whole window height */}
      <body className="min-h-full flex flex-col">
        <LanguageSync />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
