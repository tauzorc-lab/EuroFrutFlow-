// "use client": the button reads the scroll position and reacts to clicks in the browser.
"use client";

import { useSyncExternalStore } from "react";
// Animation library (fade in/out of the button)
import { motion, AnimatePresence } from "motion/react";
// Arrow icon
import { ArrowUp } from "lucide-react";
// Texts in the selected language
import { useLanguage } from "@/i18n/useLanguage";

// The button only shows up after the visitor scrolls past this point (in pixels)
const SHOW_AFTER = 600;

// Small "store" that tells React whether the page is scrolled past SHOW_AFTER.
// React re-renders the button only when this true/false value changes.
// subscribe: listens to the page scroll ("passive" keeps scrolling smooth)
function subscribe(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}
// true when the page is scrolled further than SHOW_AFTER
const getSnapshot = () => window.scrollY > SHOW_AFTER;
const getServerSnapshot = () => false; // the server never shows it

// Floating "back to top" button in the bottom-right corner
export default function BackToTop() {
  const { t } = useLanguage();
  // true = show the button
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Scrolls the page back to the very top
  function scrollToTop() {
    // Respect the system setting "reduce motion": jump instead of sliding
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    // AnimatePresence lets the button fade out before it is removed.
    // While hidden it is not on the page, so keyboard users never tab into it.
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          // Name read by screen readers + tooltip on mouse hover
          aria-label={t.backToTop}
          title={t.backToTop}
          // Appears rising from 16px below, disappears going back down
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          // 48px on phones (comfortable touch target), 52px on larger screens.
          // focus-visible ring shows where the keyboard focus is.
          className="fixed bottom-4 right-4 z-50 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#F06000] text-white shadow-lg transition-colors hover:bg-[#D45500] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F06000]/40 md:bottom-8 md:right-8 md:h-[52px] md:w-[52px]"
        >
          {/* aria-hidden: the icon is decorative, the button already has a name */}
          <ArrowUp size={22} strokeWidth={2.5} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
