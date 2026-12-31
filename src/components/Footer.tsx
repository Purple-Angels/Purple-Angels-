import React, { useState } from 'react';
import { Phone, X, Shield, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { PurpleAngelsLogo } from './PurpleAngelsLogo';

export const Footer: React.FC = () => {
  const [modalType, setModalType] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="border-t border-purple-900/40 bg-[#06020e] pt-12 pb-10 sm:pt-16 sm:pb-12 text-sm text-purple-300/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 pb-10 sm:pb-12 border-b border-purple-900/30">
          
          {/* Brand & Mission */}
          <div className="md:col-span-5 space-y-3.5 sm:space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#14082e] border border-purple-500/35 shadow-[0_0_20px_-4px_rgba(168,85,247,0.4)]">
                <PurpleAngelsLogo className="h-7 w-7" />
              </div>
              <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white">
                Purple Angels <span className="text-purple-400">Tech</span>
              </span>
            </div>

            <p className="text-xs leading-relaxed text-purple-200/75 max-w-sm">
              Purple Angels Tech builds autonomous software architectures for the next era of enterprise: Sentineil AI autonomous workforces, continuous AI Security Auditing, and intelligent interactive software.
            </p>

            <div className="pt-1">
              <a
                href={COMPANY_INFO.phoneTel}
                className="inline-flex items-center gap-2 rounded-xl bg-purple-950/60 border border-purple-800/50 px-3.5 py-2.5 text-xs font-semibold text-white hover:border-purple-500 transition-colors min-h-[40px]"
              >
                <Phone className="h-3.5 w-3.5 text-purple-400 fill-current shrink-0" />
                <span>AI Receptionist: {COMPANY_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Software Ecosystem Links */}
          <div className="md:col-span-3 space-y-2.5 sm:space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Software Solutions
            </h4>
            <ul className="space-y-2 text-xs text-purple-200/75">
              <li>
                <a href="#sentineil-ai" className="hover:text-white transition-colors block py-0.5">
                  Sentineil AI Platform
                </a>
              </li>
              <li>
                <a href="#sentineil-ai" className="hover:text-white transition-colors block py-0.5">
                  Autonomous AI Workforce
                </a>
              </li>
              <li>
                <a href="#sentineil-ai" className="hover:text-white transition-colors block py-0.5">
                  AI Security Auditor
                </a>
              </li>
              <li>
                <a href="#voice-demo" className="hover:text-white transition-colors block py-0.5">
                  Live Voice AI Demonstration
                </a>
              </li>
              <li>
                <a href="#ecosystem" className="hover:text-white transition-colors block py-0.5">
                  Next-Gen AI Games
                </a>
              </li>
              <li>
                <a href="#roi-calculator" className="hover:text-white transition-colors block py-0.5">
                  Operational ROI Calculator
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors block py-0.5">
                  Frequently Asked Questions (FAQ)
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Trial */}
          <div className="md:col-span-4 space-y-2.5 sm:space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Direct Contact &amp; Trial
            </h4>
            <p className="text-xs text-purple-200/75 leading-relaxed">
              Need immediate access or an enterprise consultation? Call our AI receptionist 24/7 or claim your risk-free 30-day trial.
            </p>
            <div className="pt-1 flex flex-col gap-2 text-xs">
              <div>
                Phone: <a href={COMPANY_INFO.phoneTel} className="text-white hover:text-purple-300 font-mono underline underline-offset-2">{COMPANY_INFO.phone}</a>
              </div>
              <div>
                Location: <span className="text-purple-200">{COMPANY_INFO.location}</span>
              </div>
              <div className="pt-1">
                <a
                  href="#free-trial"
                  className="font-bold text-purple-400 hover:text-purple-300 underline underline-offset-4 inline-block py-1"
                >
                  Start Sentineil AI 30-Day Free Trial &rarr;
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-400/80 text-center sm:text-left">
          <div>
            &copy; {new Date().getFullYear()} Purple Angels Tech Inc. All rights reserved.
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <button
              onClick={() => setModalType('privacy')}
              className="hover:text-white transition-colors cursor-pointer py-1"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => setModalType('terms')}
              className="hover:text-white transition-colors cursor-pointer py-1"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Policy / Terms Modal with Safe Area Containment */}
      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-4">
          <div className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl sm:rounded-3xl border border-purple-500/40 bg-[#100624] p-5 sm:p-8 text-purple-200 shadow-2xl">
            <div className="flex items-center justify-between border-b border-purple-900/50 pb-3 sm:pb-4">
              <div className="flex items-center gap-2 font-display text-base sm:text-lg font-bold text-white">
                {modalType === 'privacy' ? (
                  <>
                    <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-purple-400 shrink-0" />
                    <span>Privacy Policy — Purple Angels Tech</span>
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-purple-400 shrink-0" />
                    <span>Terms of Service — Purple Angels Tech</span>
                  </>
                )}
              </div>
              <button
                onClick={() => setModalType(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-purple-300 hover:bg-purple-900/50 hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3.5 sm:space-y-4 text-xs leading-relaxed text-purple-200/90">
              {modalType === 'privacy' ? (
                <>
                  <p>
                    Purple Angels Tech Inc. (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is dedicated to safeguarding user privacy and enterprise confidentiality.
                  </p>
                  <h5 className="font-semibold text-white">1. Data Ingestion &amp; Sentineil AI Isolation</h5>
                  <p>
                    All corporate data, call transcripts, customer identifiers, and telemetry processed by Sentineil AI are siloed in isolated, encrypted tenant boundaries. Client data is never used to train public foundational models without explicit contractual permission.
                  </p>
                  <h5 className="font-semibold text-white">2. Telephone Audio &amp; Voice Receptionist</h5>
                  <p>
                    Calls placed to our AI Receptionist at +1-307-263-6162 are processed in real-time for customer qualification, demonstration, and scheduling. Recordings and transcripts are protected under enterprise-grade encryption.
                  </p>
                  <h5 className="font-semibold text-white">3. Information We Collect</h5>
                  <p>
                    When submitting trial claims or lead forms, we store your name, business email, phone number, and company name strictly to facilitate onboarding, billing, and support.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    By accessing Purple Angels Tech or utilizing Sentineil AI services, you agree to these Terms of Service.
                  </p>
                  <h5 className="font-semibold text-white">1. Autonomous Services &amp; 30-Day Free Trial</h5>
                  <p>
                    Our 30-day free trial allows full exploratory access to Sentineil AI voice and workforce automation capabilities without upfront credit card requirements. Users may cancel or transition to paid enterprise tiers upon conclusion.
                  </p>
                  <h5 className="font-semibold text-white">2. Acceptable Use</h5>
                  <p>
                    You agree not to utilize Sentineil AI or Purple Angels Tech software for illicit spamming, deceptive impersonation, unlawful surveillance, or harassment. We maintain the right to terminate access for terms violations.
                  </p>
                  <h5 className="font-semibold text-white">3. Intellectual Property</h5>
                  <p>
                    Purple Angels Tech Inc. retains all rights, title, and interest in and to Sentineil AI, AI Security Auditor, and proprietary software engines.
                  </p>
                </>
              )}
            </div>

            <div className="mt-5 sm:mt-6 flex justify-end border-t border-purple-900/40 pt-4">
              <button
                onClick={() => setModalType(null)}
                className="rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-purple-500 cursor-pointer min-h-[40px]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
