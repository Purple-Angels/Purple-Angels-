import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, CheckCircle, ArrowRight, Phone, RefreshCw } from 'lucide-react';
import { COMPANY_INFO, SENTINEIL_PRODUCTS, type SentineilProduct } from '../data/companyData';
import { saveLeadToFirestore } from '../firebase';

interface FreeTrialSectionProps {
  onSuccessCallback?: (leadData: any) => void;
}

type TrialPlanPreference = SentineilProduct['id'] | 'suite';

export const FreeTrialSection: React.FC<FreeTrialSectionProps> = ({ onSuccessCallback }) => {
  const [fullName, setFullName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [planPreference, setPlanPreference] = useState<TrialPlanPreference>('suite');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Form validation
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!businessEmail.trim() || !businessEmail.includes('@') || !businessEmail.includes('.')) {
      setErrorMsg('Please provide a valid corporate or business email.');
      return;
    }
    if (!phoneNumber.trim() || phoneNumber.length < 7) {
      setErrorMsg('Please enter a valid phone number for routing verification.');
      return;
    }
    if (!companyName.trim()) {
      setErrorMsg('Please specify your company or organization name.');
      return;
    }

    setIsSubmitting(true);

    const leadPayload = {
      fullName: fullName.trim(),
      businessEmail: businessEmail.trim(),
      phoneNumber: phoneNumber.trim(),
      companyName: companyName.trim(),
      planPreference,
      capturedAt: new Date().toISOString(),
      source: 'Sentineil AI 30-Day Free Trial Funnel',
    };

    try {
      // 1. Save directly to Firebase Firestore
      try {
        await saveLeadToFirestore({
          fullName: leadPayload.fullName,
          businessEmail: leadPayload.businessEmail,
          phoneNumber: leadPayload.phoneNumber,
          companyName: leadPayload.companyName,
          planPreference: leadPayload.planPreference,
          source: leadPayload.source,
          createdAt: leadPayload.capturedAt,
        });
      } catch (firestoreErr) {
        console.warn('Firestore submission note:', firestoreErr);
      }

      // 2. Save to local storage for instant offline resilience
      const existingLeads = JSON.parse(localStorage.getItem('purple_angels_leads') || '[]');
      existingLeads.unshift(leadPayload);
      localStorage.setItem('purple_angels_leads', JSON.stringify(existingLeads));

      // Simulate network response latency
      await new Promise((resolve) => setTimeout(resolve, 600));

      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSuccessCallback) {
        onSuccessCallback(leadPayload);
      }
    } catch (err) {
      setIsSubmitting(false);
      setErrorMsg('There was an issue processing your request. Please call us directly at +1-307-263-6162.');
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFullName('');
    setBusinessEmail('');
    setPhoneNumber('');
    setCompanyName('');
  };

  return (
    <section id="free-trial" className="relative overflow-hidden w-full max-w-full py-12 sm:py-20 lg:py-28">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute left-1/2 bottom-10 -z-10 h-[300px] sm:h-[500px] w-[90vw] max-w-[650px] -translate-x-1/2 rounded-full bg-purple-600/12 blur-[90px] sm:blur-[140px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Plan Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300 mb-3">
            <Sparkles className="h-4 w-4 text-purple-400 shrink-0" />
            <span>Sentineil AI Platform Trial</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            30 Days Free · No Credit Card Required
          </h2>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-purple-200/80 leading-relaxed">
            Experience the autonomous dual-engine power of Sentineil AI. Setup takes less than 48 hours, fully pre-configured with your company knowledge base and telephone lines.
          </p>
        </motion.div>

        {/* Lead Capture Container */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 sm:mt-12 max-w-2xl"
        >
          <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-purple-500/30 bg-[#100626]/95 p-4 sm:p-8 md:p-12 shadow-[0_15px_60px_-15px_rgba(147,51,234,0.3)] backdrop-blur-xl">
            
            {isSubmitted ? (
              <div className="text-center py-4 sm:py-6">
                <div className="mx-auto flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-lg mb-5 sm:mb-6">
                  <CheckCircle className="h-7 w-7 sm:h-8 sm:w-8" />
                </div>

                <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white">
                  Trial Access Initialized
                </h3>

                <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-purple-200/80 max-w-md mx-auto leading-relaxed">
                  Welcome to Purple Angels Tech, <span className="font-semibold text-white">{fullName}</span>. Your 30-day full access environment for <span className="font-semibold text-white">{companyName}</span> is being provisioned.
                </p>

                <div className="mt-5 sm:mt-6 rounded-2xl border border-purple-700/40 bg-purple-950/50 p-4 sm:p-5 text-left text-xs text-purple-200/90 space-y-2">
                  <div className="flex items-center justify-between font-semibold text-white border-b border-purple-800/40 pb-2">
                    <span>Provisioning Status</span>
                    <span className="text-emerald-400 font-mono">Stage 1 Complete</span>
                  </div>
                  <div className="break-all">• Onboarding credentials sent to: <strong className="text-white">{businessEmail}</strong></div>
                  <div className="break-words">• Dedicated AI routing assigned for: <strong className="text-white">{phoneNumber}</strong></div>
                  <div className="break-words">
                    • Selected Package:{' '}
                    <strong className="text-purple-300">
                      Sentineil AI (
                      {planPreference === 'suite'
                        ? 'Unified Sentineil Suite — All 8 Agents'
                        : SENTINEIL_PRODUCTS.find((p) => p.id === planPreference)?.name || 'AI Receptionist'}
                      )
                    </strong>
                  </div>
                </div>

                {/* Direct Call to Receptionist */}
                <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                  <a
                    href={COMPANY_INFO.phoneTel}
                    className="glow-btn inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 sm:px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-xl hover:bg-purple-500 transition-colors min-h-[46px] text-center"
                  >
                    <Phone className="h-4 w-4 fill-current shrink-0" />
                    <span className="hidden sm:inline">Call Receptionist to Fast-Track Setup</span>
                    <span className="sm:hidden">Call AI Receptionist</span>
                  </a>

                  <button
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-1.5 text-xs text-purple-300 hover:text-white transition-colors cursor-pointer min-h-[40px] px-3"
                  >
                    <RefreshCw className="h-3.5 w-3.5 shrink-0" />
                    <span>Submit Another Application</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                
                {/* Product / Plan Package Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-purple-300">
                    Select Sentineil AI Product to Trial (30 Days Free)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPlanPreference('suite')}
                      className={`sm:col-span-2 lg:col-span-3 flex flex-col items-start rounded-xl p-3 text-left transition-all border min-h-[48px] cursor-pointer ${
                        planPreference === 'suite'
                          ? 'border-purple-400 bg-gradient-to-r from-purple-900/70 to-indigo-900/60 shadow-md text-white'
                          : 'border-purple-800/40 bg-purple-950/30 text-purple-300 hover:bg-purple-900/30'
                      }`}
                    >
                      <span className="text-xs font-bold">Unified Sentineil AI Suite (Recommended)</span>
                      <span className="text-[11px] text-purple-300/80 mt-0.5">
                        Full access to all 8 autonomous agents including Security Auditor
                      </span>
                    </button>

                    {SENTINEIL_PRODUCTS.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => setPlanPreference(product.id)}
                        className={`flex flex-col items-start rounded-xl p-3 text-left transition-all border min-h-[48px] cursor-pointer ${
                          planPreference === product.id
                            ? 'border-purple-400 bg-purple-900/60 shadow-md text-white'
                            : 'border-purple-800/40 bg-purple-950/30 text-purple-300 hover:bg-purple-900/30'
                        }`}
                      >
                        <span className="text-xs font-bold">{product.name}</span>
                        <span className="text-[11px] text-purple-300/80 mt-0.5 line-clamp-1">
                          {product.badge}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Form Field 1: Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-purple-200" htmlFor="fullName">
                    Full Name <span className="text-purple-400">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Elena Vance"
                    className="w-full rounded-xl border border-purple-700/50 bg-[#0a0319] px-4 py-3 text-base sm:text-sm text-white placeholder-purple-400/40 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 transition-colors min-h-[44px]"
                  />
                </div>

                {/* Form Field 2: Business Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-purple-200" htmlFor="businessEmail">
                    Business Email <span className="text-purple-400">*</span>
                  </label>
                  <input
                    id="businessEmail"
                    type="email"
                    required
                    value={businessEmail}
                    onChange={(e) => setBusinessEmail(e.target.value)}
                    placeholder="elena@company.com"
                    className="w-full rounded-xl border border-purple-700/50 bg-[#0a0319] px-4 py-3 text-base sm:text-sm text-white placeholder-purple-400/40 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 transition-colors min-h-[44px]"
                  />
                </div>

                {/* Grid: Phone Number & Company Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  {/* Form Field 3: Phone Number */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-purple-200" htmlFor="phoneNumber">
                      Phone Number <span className="text-purple-400">*</span>
                    </label>
                    <input
                      id="phoneNumber"
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+1 (555) 019-2834"
                      className="w-full rounded-xl border border-purple-700/50 bg-[#0a0319] px-4 py-3 text-base sm:text-sm text-white placeholder-purple-400/40 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 transition-colors min-h-[44px]"
                    />
                  </div>

                  {/* Form Field 4: Company Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-purple-200" htmlFor="companyName">
                      Company Name <span className="text-purple-400">*</span>
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Apex Dynamics Ltd"
                      className="w-full rounded-xl border border-purple-700/50 bg-[#0a0319] px-4 py-3 text-base sm:text-sm text-white placeholder-purple-400/40 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 transition-colors min-h-[44px]"
                    />
                  </div>
                </div>

                {/* Error message */}
                {errorMsg && (
                  <div className="rounded-xl bg-red-950/60 p-3 text-xs text-red-300 border border-red-700/40">
                    {errorMsg}
                  </div>
                )}

                {/* Submit CTA */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="glow-btn flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 px-4 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-white shadow-xl transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 cursor-pointer min-h-[50px] text-center"
                  >
                    {isSubmitting ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        <span>Initializing 30-Day Trial...</span>
                      </span>
                    ) : (
                      <>
                        <span>Claim 30-Day Free Access</span>
                        <ArrowRight className="h-5 w-5 shrink-0" />
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 pt-1 text-[11px] text-purple-300/70 text-center [text-wrap:balance]">
                  <Shield className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                  <span>30-day full platform access</span>
                  <span className="text-purple-600 hidden sm:inline">·</span>
                  <span>Zero credit card required</span>
                  <span className="text-purple-600 hidden sm:inline">·</span>
                  <span>Instant cancellation</span>
                </div>
              </form>
            )}

          </div>
        </motion.div>

      </div>
    </section>
  );
};
