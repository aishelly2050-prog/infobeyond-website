import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsCounter } from './components/StatsCounter';
import { AboutSection } from './components/AboutSection';
import { SolutionsSection } from './components/SolutionsSection';
import { UniversityErpDeepDive } from './components/UniversityErpDeepDive';
import { InteractiveEstimator } from './components/InteractiveEstimator';
import { WhyChooseUs } from './components/WhyChooseUs';
import { OemPartners } from './components/OemPartners';
import { SectorsServed } from './components/SectorsServed';
import { TestimonialsFaq } from './components/TestimonialsFaq';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteInitialTopic, setQuoteInitialTopic] = useState<string | undefined>(undefined);
  const [highlightedSolutionId, setHighlightedSolutionId] = useState<string | null>(null);

  const handleOpenQuoteModal = (topic?: string) => {
    setQuoteInitialTopic(topic);
    setIsQuoteModalOpen(true);
  };

  const handleCloseQuoteModal = () => {
    setIsQuoteModalOpen(false);
    setQuoteInitialTopic(undefined);
  };

  const handleSelectSolution = (solutionId: string) => {
    setHighlightedSolutionId(solutionId);
    setTimeout(() => {
      const el = document.getElementById(`sol-card-${solutionId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 150);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-teal-500 selection:text-slate-950 font-sans antialiased">
      {/* Sticky Navigation Header */}
      <Navbar onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero 
          onOpenQuoteModal={handleOpenQuoteModal} 
          onSelectSolution={handleSelectSolution}
        />

        {/* 2. Trust Metrics & Stats */}
        <StatsCounter />

        {/* 3. About Us & Methodology */}
        <AboutSection onOpenQuoteModal={() => handleOpenQuoteModal('General Consulting & Systems Integration')} />

        {/* 4. Core Solutions & Engineering Capabilities */}
        <SolutionsSection 
          onOpenQuoteModal={handleOpenQuoteModal} 
          selectedSolutionId={highlightedSolutionId}
        />

        {/* 5. Flagship: Higher Education University Management ERP */}
        <UniversityErpDeepDive onOpenQuoteModal={handleOpenQuoteModal} />

        {/* 6. Interactive Solution & Proposal Configurator */}
        <InteractiveEstimator onOpenQuoteModal={handleOpenQuoteModal} />

        {/* 7. Why IBTPL / Differentiators */}
        <WhyChooseUs onOpenQuoteModal={() => handleOpenQuoteModal('Infrastructure Audit & AMC')} />

        {/* 8. Multi-OEM Technology Partners */}
        <OemPartners />

        {/* 9. Target Industry Sectors */}
        <SectorsServed onOpenQuoteModal={handleOpenQuoteModal} />

        {/* 10. Testimonials & FAQs */}
        <TestimonialsFaq />

        {/* 11. Contact & RFQ Center */}
        <ContactSection initialInterest={quoteInitialTopic} />
      </main>

      {/* Corporate Footer */}
      <Footer />

      {/* Interactive Global Quote Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={handleCloseQuoteModal}
        initialTopic={quoteInitialTopic}
      />

      {/* Quick Access Floating WhatsApp / Call Button */}
      <FloatingWhatsApp />
    </div>
  );
}
