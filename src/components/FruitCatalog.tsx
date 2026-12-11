"use client";

// React hook to remember the selected filter
import { useRef, useState } from "react";
// Animation library
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "@/i18n/useLanguage";
import { withBasePath } from "@/lib/basePath";
// Next.js optimized image component
import Image from "next/image";
import { ChevronLeft, ChevronRight, Info, Search, X } from "lucide-react";
// Google Fonts loaded through Next.js
import { Plus_Jakarta_Sans, Inter, Figtree } from "next/font/google";

// Main font of the section (titles and product names)
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

// Secondary font (label, badge, product details, status and "Cotar" link)
const inter = Inter({
  subsets: ["latin"],
});

// Font of the filter buttons and the "Abrir mais" button
const figtree = Figtree({
  subsets: ["latin"],
});

// "Cotar" link: opens WhatsApp Web in a new tab (number set in src/lib/whatsapp.ts)
import { WHATSAPP_URL, newTabProps } from "@/lib/whatsapp";

// Photo of each product and whether it appears in the "Exportação" filter.
// Same order as the products in translations.ts.
const dadosProdutos = [
  { imagem: "mango.jpg", exportacao: true },
  { imagem: "grape.jpg", exportacao: true },
  { imagem: "passionfruit.jpg", exportacao: false },
  { imagem: "avocado.jpg", exportacao: false },
  { imagem: "papaya.jpg", exportacao: false },
  { imagem: "lemon.jpg", exportacao: true },
];

// Position of the "Exportação" button in the filters list (Todos = 0, Mercado interno = 1)
const FILTRO_EXPORTACAO = 2;

// How many cards each page shows (2 rows of 3)
const POR_PAGINA = 6;

// Text used for the search comparison: lowercase and without accents,
// so "maca", "Maçã" and "MAÇA" all match each other
function normalizar(texto: string) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

// Sizes follow the same scale as the InstitutionalTimeline section
export default function FruitCatalog() {
  // Selected filter (position in the list; starts with the first one, "Todos")
  const [filtro, setFiltro] = useState(0);
  // Current page (starts at 1)
  const [pagina, setPagina] = useState(1);
  // Text typed in the search bar
  const [busca, setBusca] = useState("");
  // Search input, to give it focus back after clearing it
  const buscaRef = useRef<HTMLInputElement>(null);
  // Top of the catalog, to scroll back there when the page changes
  const topoRef = useRef<HTMLDivElement>(null);
  // Texts in the selected language
  const { t } = useLanguage();

  // Join the translated texts with the fixed data of each product,
  // keep only the export fruits when the "Exportação" filter is selected,
  // then keep only the products whose name contains the searched text
  const produtos = t.catalog.products.map((texto, i) => ({ ...texto, ...dadosProdutos[i] }));
  const termo = normalizar(busca);
  const produtosVisiveis = produtos
    .filter((produto) => filtro !== FILTRO_EXPORTACAO || produto.exportacao)
    .filter((produto) => normalizar(produto.name).includes(termo));

  // Number of pages (at least 1, even with no results)
  const totalPaginas = Math.max(1, Math.ceil(produtosVisiveis.length / POR_PAGINA));
  // Safety: never past the last page
  const paginaAtual = Math.min(pagina, totalPaginas);
  // Cards of the current page only
  const produtosNaTela = produtosVisiveis.slice((paginaAtual - 1) * POR_PAGINA, paginaAtual * POR_PAGINA);

  // Changing the filter starts again from the first page
  function trocarFiltro(i: number) {
    setFiltro(i);
    setPagina(1);
  }

  // Typing in the search bar also goes back to the first page
  function trocarBusca(texto: string) {
    setBusca(texto);
    setPagina(1);
  }

  // Goes to another page and scrolls smoothly back to the top of the catalog
  // (only if the top is above the screen, so it does not jump when already visible)
  function irParaPagina(numero: number) {
    setPagina(numero);
    const topo = topoRef.current;
    if (topo && topo.getBoundingClientRect().top < 0) {
      topo.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    // The id allows anchor links (href="#produtos") to scroll here.
    <section id="produtos" className={`${jakarta.className} px-6 py-20 sm:px-8 md:py-24 lg:py-28`}>

      {/* Section container: same max width as the other sections */}
      <div ref={topoRef} className="mx-auto max-w-[1260px] scroll-mt-6">

        {/* 1. Header row: label on the left, badge on the right, gray line below */}
        <div className="flex justify-between items-center gap-3 lg:pr-[95px] pb-[10px] border-b-2 border-[#E2E8F0]">
          <span className={`${inter.className} font-bold uppercase text-[13px] leading-[20px] tracking-[0.14em] sm:text-lg sm:leading-[28px] text-[#065F46]`}>
            {t.catalog.label}
          </span>
          <span className={`${inter.className} shrink-0 px-[12px] py-[6px] lg:px-[20px] lg:py-[8px] rounded-[8px] bg-[#F1F5F9] border-2 border-[#E2E8F0] font-semibold text-[13px] leading-[18px] lg:text-[16px] lg:leading-[24px] text-[#64748B]`}>
            {t.catalog.badge}
          </span>
        </div>

        {/* Section title */}
        <h2 className="mt-[16px] font-bold text-[34px] sm:text-[48px] md:text-[54px] leading-tight tracking-[-1.8px] text-[#0F172A]">
          {t.catalog.title}
        </h2>

        {/* 2. Toolbar: filters, search bar and pagination on the same row
            (centered; on smaller screens the groups wrap onto new lines) */}
        <div className="mt-[24px] lg:mt-[32px] flex flex-wrap items-center justify-center gap-[12px] lg:gap-[20px]">

        {/* Filter buttons.
            The orange pill is a separate element that slides
            from one button to another (layoutId). */}
        <div className={`${figtree.className} flex flex-wrap justify-center gap-[6px] sm:gap-[8px] lg:gap-[20px] font-semibold text-[13px] sm:text-[14px] leading-[20px] lg:text-[21px] lg:leading-[26px]`}>
          {t.catalog.filters.map((item, i) => (
            <button
              key={i}
              onClick={() => trocarFiltro(i)}
              className="relative px-[12px] py-[9px] sm:px-[14px] sm:py-[10px] lg:px-[36px] lg:py-[18px] rounded-full bg-white border-2 border-[#E2E8F0] cursor-pointer"
            >
              {/* Sliding orange pill: only rendered inside the selected button.
                  z-10 keeps it above the other buttons while it moves,
                  and -inset-[2px] also covers the gray border */}
              {filtro === i && (
                <motion.span
                  layoutId="filtro-ativo"
                  className="absolute -inset-[2px] z-10 rounded-full bg-[#F06000]"
                  transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                />
              )}
              {/* Text above the pill: white on the selected button, orange on the others */}
              <span
                className={`relative z-20 transition-colors duration-300 ${
                  filtro === i ? "text-white" : "text-[#F06000]"
                }`}
              >
                {item}
              </span>
            </button>
          ))}
        </div>

        {/* Search bar: filters the cards by product name while the visitor types.
            White pill with the same gray border as the filter buttons; orange border on focus.
            The "X" button appears only when there is text and clears it. */}
        <div className="flex w-full justify-center sm:w-auto">
          <div className="relative w-full sm:w-[300px] lg:w-[320px]">
            <Search
              className="pointer-events-none absolute left-[18px] lg:left-[22px] top-1/2 -translate-y-1/2 h-[20px] w-[20px] lg:h-[22px] lg:w-[22px] text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              ref={buscaRef}
              type="search"
              value={busca}
              onChange={(e) => trocarBusca(e.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              aria-label={t.catalog.searchLabel}
              className={`${inter.className} w-full rounded-full border-2 border-[#E2E8F0] bg-white py-[9px] pl-[48px] pr-[48px] lg:py-[18px] lg:pl-[56px] lg:pr-[56px] text-[15px] leading-[22px] lg:text-[18px] lg:leading-[26px] text-[#0F172A] placeholder:text-[#94A3B8] outline-none transition-colors focus:border-[#F06000] [&::-webkit-search-cancel-button]:hidden`}
            />
            {busca && (
              <button
                type="button"
                onClick={() => {
                  trocarBusca("");
                  buscaRef.current?.focus();
                }}
                aria-label={t.catalog.clearSearch}
                className="absolute right-[12px] lg:right-[16px] top-1/2 -translate-y-1/2 flex h-[30px] w-[30px] items-center justify-center rounded-full text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

          {/* Pagination: ‹ 1 2 3 ›
              Round buttons; the current page is orange (same sliding pill as the filters).
              The arrows are disabled on the first / last page.
              Always visible, so the row does not jump when the search finds nothing. */}
          {(
            <nav aria-label={t.catalog.paginationLabel} className={`${figtree.className} ${totalPaginas === 1 ? "hidden sm:flex" : "flex"} items-center justify-center gap-[8px] lg:gap-[12px]`}>
              <button
                type="button"
                onClick={() => irParaPagina(paginaAtual - 1)}
                disabled={paginaAtual === 1}
                aria-label={t.catalog.previousPage}
                className="flex h-[44px] w-[44px] lg:h-[52px] lg:w-[52px] items-center justify-center rounded-full border-2 border-[#E2E8F0] bg-white text-[#F06000] transition-colors hover:border-[#F06000]/40 disabled:cursor-default disabled:text-[#CBD5E1] disabled:hover:border-[#E2E8F0] cursor-pointer"
              >
                <ChevronLeft className="h-[20px] w-[20px] lg:h-[24px] lg:w-[24px]" aria-hidden="true" />
              </button>

              {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((numero) => (
                <button
                  key={numero}
                  type="button"
                  onClick={() => irParaPagina(numero)}
                  // aria-current marks the current page for screen readers
                  aria-current={numero === paginaAtual ? "page" : undefined}
                  aria-label={`${t.catalog.pageLabel} ${numero}`}
                  className="relative flex h-[44px] w-[44px] lg:h-[52px] lg:w-[52px] items-center justify-center rounded-full border-2 border-[#E2E8F0] bg-white font-semibold text-[17px] lg:text-[20px] cursor-pointer"
                >
                  {numero === paginaAtual && (
                    <motion.span
                      layoutId="pagina-ativa"
                      className="absolute -inset-[2px] z-10 rounded-full bg-[#F06000]"
                      transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                    />
                  )}
                  <span className={`relative z-20 transition-colors duration-300 ${numero === paginaAtual ? "text-white" : "text-[#F06000]"}`}>
                    {numero}
                  </span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => irParaPagina(paginaAtual + 1)}
                disabled={paginaAtual === totalPaginas}
                aria-label={t.catalog.nextPage}
                className="flex h-[44px] w-[44px] lg:h-[52px] lg:w-[52px] items-center justify-center rounded-full border-2 border-[#E2E8F0] bg-white text-[#F06000] transition-colors hover:border-[#F06000]/40 disabled:cursor-default disabled:text-[#CBD5E1] disabled:hover:border-[#E2E8F0] cursor-pointer"
              >
                <ChevronRight className="h-[20px] w-[20px] lg:h-[24px] lg:w-[24px]" aria-hidden="true" />
              </button>
            </nav>
          )}

        </div>

        {/* 3. Product cards: 1 column on phones, 2 on tablets/small laptops,
            3 columns (2 rows of 3) on screens 1280px and wider */}
        {/* Changing the filter: the current grid fades out quickly ("exit"),
            then the new grid mounts and its cards rise in one after the other.
            mode="wait" waits for the fade-out before showing the new cards.
            "Todos" and "Mercado interno" show the same list, so they share
            the same key and switching between them does not animate.
            Changing the page also swaps the grid the same way.
            Typing in the search bar does not swap the grid (it would flicker on
            every key); the cards that no longer match simply leave. */}
        <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${filtro === FILTRO_EXPORTACAO ? "exportacao" : "todos"}-${paginaAtual}`}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          className="mt-[24px] lg:mt-[32px] grid grid-cols-2 gap-[10px] sm:grid-cols-1 sm:gap-[16px] lg:grid-cols-[repeat(2,423px)] lg:justify-center lg:gap-[25px] xl:grid-cols-3"
        >
          {produtosNaTela.map((produto, index) => (
            // Card: fades in and slides up when it enters the screen.
            // Cards in the same row appear one after the other, left to right.
            // On hover, the card moves up a little and its shadow grows.
            // "group" lets the "Cotar" arrow react to the card hover.
            // "flex flex-col h-full": every card has the same height and the
            // bottom row is pushed to the bottom (mt-auto), so all cards line up.
            <motion.div
              key={produto.imagem}
              initial={{ opacity: 0, y: 40 }}
              // Entrance: staggered by column (delay only applies here)
              whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: (index % 3) * 0.15 } }}
              viewport={{ once: true, amount: 0.3 }}
              // Hover lift: immediate, no delay
              // Hover: the card rises 8px
              whileHover={{ y: -8 }}
              transition={{ duration: 0.25 }}
              className="group flex flex-col h-full p-[10px] pb-[8px] sm:p-[16px] sm:pb-[10px] lg:p-[27px] lg:pb-[14px] rounded-[20px] bg-white border-2 border-[#E2E8F0] shadow-sm hover:shadow-xl hover:border-[#F06000]/40 transition-[box-shadow,border-color] duration-300 overflow-hidden"
            >
              {/* Photo: the box sets the size and corners, the image fills it */}
              <div className="relative h-[100px] sm:h-[200px] lg:h-[239px] rounded-[10px] overflow-hidden">
                <Image
                  src={withBasePath(`/images/fruits/${produto.imagem}`)}
                  alt={produto.imageAlt}
                  fill
                  // Hover on the card: the photo zooms in slowly
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Product name: Plus Jakarta Sans Bold (inherited from the section).
                  min-h reserves 2 lines, so short names take the same space as long ones */}
              <h3 className="mt-[10px] lg:mt-[20px] sm:min-h-[52px] lg:min-h-[62px] font-bold text-[15px] leading-[20px] sm:text-[19px] sm:leading-[26px] lg:text-[24px] lg:leading-[31px] text-[#0F172A]">
                {produto.name}
              </h3>

              {/* Product details: Inter Regular, gray. Also reserves 2 lines */}
              <p className={`${inter.className} hidden sm:block mt-[4px] max-w-[301px] sm:min-h-[44px] lg:min-h-[62px] font-normal text-[12px] leading-[17px] sm:text-[15px] sm:leading-[22px] lg:text-[20px] lg:leading-[31px] text-[#64748B]`}>
                {produto.detail}
              </p>

              {/* Bottom row: divider line, status on the left, "Cotar" link on the right.
                  The wrapper's mt-auto pins it to the bottom of the card.
                  whitespace-nowrap keeps it on one line in every card; in the
                  3-column layout (xl) the text is a bit smaller so it always fits. */}
              <div className="mt-auto pt-[10px] sm:pt-[20px] lg:pt-[41px]">
              <div className={`${inter.className} flex flex-col items-start sm:flex-row sm:justify-between sm:items-center gap-x-3 whitespace-nowrap pt-[8px] sm:pt-[12px] lg:pt-[20px] border-t-2 border-[#F1F5F9] text-[13px] leading-[20px] sm:text-[17px] sm:leading-[26px] lg:text-[24px] lg:leading-[37px] xl:text-[20px] xl:leading-[31px]`}>
                <span className="font-semibold text-[#047857]">{produto.status}</span>
                {/* The arrow moves right when the card is hovered */}
                {/* Opens WhatsApp Web in a new tab */}
                <a href={WHATSAPP_URL} {...newTabProps} className="font-medium text-[#0F172A] transition-colors group-hover:text-[#F06000]">
                  {t.catalog.quote}{" "}
                  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        </AnimatePresence>

        {/* No results: light-gray notice in place of the cards.
            role="status": screen readers announce it when it appears. */}
        <div role="status">
          {produtosVisiveis.length === 0 && (
            <p className={`${figtree.className} mx-auto mt-[24px] lg:mt-[32px] flex w-fit items-center gap-[10px] px-[28px] py-[14px] lg:px-[39px] lg:py-[19px] rounded-full bg-[#F1F5F9] border-2 border-[#E2E8F0] text-[#64748B] font-semibold text-[17px] leading-[22px] lg:text-[23px] lg:leading-[28px]`}>
              <Info className="h-[20px] w-[20px] lg:h-[24px] lg:w-[24px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
              {t.catalog.noResults}
            </p>
          )}
        </div>

      </div>
    </section>
  );
}