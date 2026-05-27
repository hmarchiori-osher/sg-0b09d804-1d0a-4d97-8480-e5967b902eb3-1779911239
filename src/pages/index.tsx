import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProblemSection } from "@/components/ProblemSection";
import { SolutionSection } from "@/components/SolutionSection";
import { OffersSection } from "@/components/OffersSection";
import { PrinterOptions } from "@/components/PrinterOptions";
import { AlternativePlans } from "@/components/AlternativePlans";
import { OnboardingSection } from "@/components/OnboardingSection";
import { HomologationSection } from "@/components/HomologationSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <SEO 
        title="OSHER K-LABEL - Etiquetas de Validade com Sistema Incluso"
        description="Compre etiquetas OSHER e ganhe acesso ao K-LABEL. Sistema de impressão com QR Code, controle de validade e rastreabilidade completa para sua operação."
      />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <ProblemSection />
          <SolutionSection />
          <OffersSection />
          <PrinterOptions />
          <AlternativePlans />
          <OnboardingSection />
          <HomologationSection />
          <ComparisonSection />
          <FinalCTA />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
}