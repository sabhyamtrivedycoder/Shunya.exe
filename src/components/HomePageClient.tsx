'use client';

import { useState } from 'react';
import { MarketProvider } from '@/context/MarketContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { BeforeAfterLab } from '@/components/sections/BeforeAfterLab';
import { LearnPlaybook } from '@/components/sections/LearnPlaybook';
import { ServicesMatrix } from '@/components/sections/ServicesMatrix';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { ScopeEstimator } from '@/components/sections/ScopeEstimator';
import { PricingTiers } from '@/components/sections/PricingTiers';
import { FAQSection } from '@/components/sections/FAQSection';
import { BriefModal, type BriefPrefill } from '@/components/ui/BriefModal';

export function HomePageClient() {
  const [modalOpen, setModalOpen] = useState(false);
  const [briefPrefill, setBriefPrefill] = useState<BriefPrefill | null>(null);

  const openBrief = (prefill?: BriefPrefill) => {
    setBriefPrefill(prefill ?? null);
    setModalOpen(true);
  };

  return (
    <MarketProvider>
      <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
        <Navbar onOpenBrief={() => openBrief()} />
        <main>
          <Hero onOpenBrief={() => openBrief()} />
          <BeforeAfterLab onOpenBrief={openBrief} />
          <LearnPlaybook />
          <ServicesMatrix onSelectService={openBrief} />
          <CaseStudies />
          <ScopeEstimator onLockScope={openBrief} />
          <PricingTiers onSelectTier={openBrief} />
          <FAQSection />
        </main>
        <Footer onOpenBrief={() => openBrief()} />
        <BriefModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          prefill={briefPrefill}
        />
      </div>
    </MarketProvider>
  );
}
