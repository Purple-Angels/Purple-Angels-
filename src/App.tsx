/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProofMarquee } from './components/SocialProofMarquee';
import { DemoBanner } from './components/DemoBanner';
import { ProductEcosystem } from './components/ProductEcosystem';
import { ValuePillarsAndRoi } from './components/ValuePillarsAndRoi';
import { FAQSection } from './components/FAQSection';
import { FreeTrialSection } from './components/FreeTrialSection';
import { Footer } from './components/Footer';
import { KnowledgeBaseChatbot } from './components/KnowledgeBaseChatbot';

export default function App() {
  const scrollToTrial = () => {
    const el = document.getElementById('free-trial');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#070212] text-slate-100 selection:bg-purple-600 selection:text-white relative">
      {/* Global Navigation Bar */}
      <Navbar onOpenTrial={scrollToTrial} />

      {/* Main Conversion Flow */}
      <main className="w-full max-w-full overflow-x-clip relative">
        {/* Section 1: Hero (Above the Fold) */}
        <Hero onScrollToTrial={scrollToTrial} />

        {/* Social Proof: Live Counters & Trusted Industry Leaders Marquee */}
        <SocialProofMarquee />

        {/* Section 2: Interactive Voice AI Demonstration & Live Call Simulator */}
        <DemoBanner />

        {/* Section 3: Flagship Architecture Showcase (Sentineil AI Dual Engine + Ecosystem Teasers) */}
        <ProductEcosystem onClaimTrial={scrollToTrial} />

        {/* Section 4: Core Value Pillars & Interactive Operational ROI Calculator */}
        <ValuePillarsAndRoi onStartTrial={scrollToTrial} />

        {/* Section 5: Frequently Asked Questions */}
        <FAQSection onClaimTrial={scrollToTrial} />

        {/* Section 6: Sentineil AI 30-Day Free Trial & Lead Capture Form */}
        <FreeTrialSection />
      </main>

      {/* Section 6: Footer & Legal Modals */}
      <Footer />

      {/* Section 7: Floating Knowledge Base Assistant Widget */}
      <KnowledgeBaseChatbot />
    </div>
  );
}
