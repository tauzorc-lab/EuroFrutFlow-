// Home page ("/"): puts all the sections of the landing page together, from top to bottom.
// Each section lives in its own file inside src/components.
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FlowSteps from "@/components/FlowSteps";
import InstitutionalTimeline from "@/components/InstitutionalTimeline";
import OperationalStandard from "@/components/OperationalStandard";
import FruitCatalog from "@/components/FruitCatalog";
import ExportSection from "@/components/ExportSection";
import CommercialContact from "@/components/CommercialContact";
import GlobalPresence from "@/components/GlobalPresence";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    // Light beige background shared by every section of the page
    <main className="bg-[#FAF9F6]">
      {/* Logo, menu links and language selector */}
      <Header />
      {/* Big photo with the main title and the "VER CATÁLOGO" button */}
      <Hero />
      {/* 6 step cards: Produtor -> Originação -> ... -> Mercado */}
      <FlowSteps />
      {/* Company history (2000 -> 2025-2026) */}
      <InstitutionalTimeline />
      {/* "Qualidade começa antes..." with 6 round icons */}
      <OperationalStandard />
      {/* Fruit cards with filters and "Abrir mais" */}
      <FruitCatalog />
      {/* Dark green block about exports */}
      <ExportSection />
      {/* Regions, map and contact form */}
      <CommercialContact />
      {/* Certifications and the +15 / 100% / +20 indicators */}
      <GlobalPresence />
      {/* Dark green footer */}
      <Footer />
    </main>
  );
}
