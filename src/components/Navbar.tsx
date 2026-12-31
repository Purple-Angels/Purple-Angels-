import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { PurpleAngelsLogo } from './PurpleAngelsLogo';

interface NavbarProps {
  onOpenTrial?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTrial }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-purple-500/20 bg-[#070212]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-8 px-3.5 sm:px-6 lg:px-8 py-3 sm:py-4">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#"
          className="group flex items-center gap-2 sm:gap-2.5 whitespace-nowrap text-sm sm:text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-95 shrink-0"
        >
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-[#14082e] border border-purple-500/35 shadow-[0_0_20px_-4px_rgba(168,85,247,0.4)] transition-transform group-hover:scale-105">
            <PurpleAngelsLogo className="h-6 w-6 sm:h-7 sm:w-7" />
          </div>
          <span className="font-display tracking-tight text-white">
            Purple Angels <span className="text-purple-400">Tech</span>
          </span>
        </a>

        {/* Zone 2: 4-5 Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-purple-200/80">
          <a
            href="#voice-demo"
            className="whitespace-nowrap transition-colors hover:text-white"
          >
            Voice AI Demo
          </a>
          <a
            href="#sentineil-ai"
            className="whitespace-nowrap transition-colors hover:text-white"
          >
            Sentineil AI
          </a>
          <a
            href="#ecosystem"
            className="whitespace-nowrap transition-colors hover:text-white"
          >
            Ecosystem
          </a>
          <a
            href="#roi-calculator"
            className="whitespace-nowrap transition-colors hover:text-white"
          >
            ROI Calculator
          </a>
          <a
            href="#faq"
            className="whitespace-nowrap transition-colors hover:text-white"
          >
            FAQ
          </a>
          <a
            href="#free-trial"
            onClick={(e) => {
              if (onOpenTrial) {
                e.preventDefault();
                onOpenTrial();
              }
            }}
            className="whitespace-nowrap transition-colors hover:text-white"
          >
            30-Day Trial
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={COMPANY_INFO.phoneTel}
            className="glow-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap min-h-[40px]"
          >
            <Phone className="h-3.5 w-3.5 fill-current" />
            <span>Call AI: {COMPANY_INFO.phone}</span>
          </a>
        </div>

        {/* Mobile menu trigger & Quick call icon */}
        <div className="flex items-center gap-1.5 sm:gap-2 md:hidden">
          <a
            href={COMPANY_INFO.phoneTel}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-purple-600 text-white shadow-md active:scale-95 transition-transform"
            aria-label="Call AI Receptionist"
            title={`Call ${COMPANY_INFO.phone}`}
          >
            <Phone className="h-4 w-4 fill-current" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-purple-800/50 bg-purple-950/50 text-purple-200 hover:text-white active:scale-95 transition-transform cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with Backdrop */}
      {mobileMenuOpen && (
        <div className="border-b border-purple-900/50 bg-[#0c0418]/98 backdrop-blur-2xl px-5 py-5 md:hidden shadow-2xl transition-all">
          <div className="flex flex-col gap-1 text-sm font-medium text-purple-200">
            <a
              href="#voice-demo"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl hover:bg-purple-900/40 text-purple-200 hover:text-white transition-colors"
            >
              Voice AI Demo
            </a>
            <a
              href="#sentineil-ai"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl hover:bg-purple-900/40 text-purple-200 hover:text-white transition-colors"
            >
              Sentineil AI Platform
            </a>
            <a
              href="#ecosystem"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl hover:bg-purple-900/40 text-purple-200 hover:text-white transition-colors"
            >
              Product Ecosystem
            </a>
            <a
              href="#roi-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl hover:bg-purple-900/40 text-purple-200 hover:text-white transition-colors"
            >
              Operational ROI Calculator
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl hover:bg-purple-900/40 text-purple-200 hover:text-white transition-colors"
            >
              Frequently Asked Questions (FAQ)
            </a>
            <a
              href="#free-trial"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenTrial) onOpenTrial();
              }}
              className="flex items-center min-h-[44px] px-3 rounded-xl hover:bg-purple-900/40 text-purple-200 hover:text-white transition-colors"
            >
              30-Day Free Trial
            </a>
            <div className="pt-3 mt-1 border-t border-purple-900/40">
              <a
                href={COMPANY_INFO.phoneTel}
                className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow-lg active:scale-98 transition-transform"
              >
                <Phone className="h-4 w-4 fill-current" />
                <span>Call AI Receptionist: {COMPANY_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
