import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  HelpCircle,
  Sparkles,
  Phone,
  ArrowRight,
  ShieldCheck,
  Zap,
  Clock,
  Lock,
  Headphones,
  CheckCircle2
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'trial' | 'technology' | 'security' | 'setup';
  badge?: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'sentineil-products',
    category: 'technology',
    badge: 'Flagship Suite',
    question: 'What products and services are offered under the Sentineil AI platform?',
    answer:
      'Sentineil AI is our flagship software platform comprising eight integrated autonomous agents: (1) AI Receptionist — 24/7 voice phone operator answering calls in under 650ms; (2) AI Chief of Staff — executive co-pilot for briefings and cross-team workflows; (3) AI Concierge — white-glove VIP guest hospitality; (4) AI Security Auditor — continuous prompt-injection defense and SOC 2/HIPAA compliance; (5) AI Brand Manager — 24/7 brand sentiment monitoring and tone-of-voice governance; (6) AI Insight Analyst — predictive SQL/BI revenue and churn forecasting; (7) AI Sales Agent — sub-60s lead qualification and deal acceleration; and (8) AI Success Manager — proactive client health monitoring and zero-churn retention.',
  },
  {
    id: 'trial-inclusion',
    category: 'trial',
    badge: '30-Day Guarantee',
    question: 'What is included in the 30-Day Free Trial?',
    answer:
      'You receive full, unrestricted access to both Sentineil AI engines: our autonomous voice receptionists with sub-650ms conversational latency and our 24/7 automated security and prompt-leak auditor. We provision your dedicated phone routing and custom company knowledge base. Zero credit card is required to begin, and there are no surprise charges or auto-renewals.',
  },
  {
    id: 'setup-speed',
    category: 'setup',
    badge: '<48h Turnkey',
    question: 'How quickly can our company be set up and live?',
    answer:
      'Most businesses go live within 24 to 48 hours. Our engineering team integrates your FAQs, appointment booking calendars, and CRM (Salesforce, HubSpot, GoHighLevel, etc.), and either provides a new local/toll-free number or routes your existing lines smoothly.',
  },
  {
    id: 'latency-speed',
    category: 'technology',
    badge: '<650ms Latency',
    question: 'Why does Sentineil AI voice sound so human and responsive?',
    answer:
      'Unlike traditional slow IVR bots or choppy voice models that suffer 2-3 second delays, Sentineil AI uses an ultra-fast streaming neural speech engine operating under 650ms. It supports natural conversational pacing, pauses, and real-time interruption so callers never feel like they are talking to a rigid machine.',
  },
  {
    id: 'call-transfers',
    category: 'technology',
    badge: 'Smart Handoff',
    question: 'Can the AI receptionist transfer callers to our human staff?',
    answer:
      'Yes! Sentineil AI intelligently handles routine questions, intake qualification, and bookings. When a VIP client, urgent emergency, or complex request comes in, it immediately performs a seamless warm transfer to your designated office or mobile team members.',
  },
  {
    id: 'security-prompt-leak',
    category: 'security',
    badge: 'SOC 2 & HIPAA',
    question: 'How does the Security Auditor prevent prompt leaks and keep customer data safe?',
    answer:
      'The AI Security Auditor acts as an autonomous firewall that continuously inspects model inputs, context windows, and outbound responses. It blocks prompt injection attacks, detects jailbreak attempts, sanitizes sensitive customer PII, and keeps all client conversational data strictly siloed.',
  },
  {
    id: 'call-right-now',
    category: 'setup',
    badge: 'Live 24/7',
    question: 'Can I call and test the AI receptionist right now before signing up?',
    answer:
      `Absolutely! You can dial our live 24/7 AI Receptionist directly at ${COMPANY_INFO.phone} from any telephone. You'll experience our natural voice, test latency under 650ms, and ask any questions about our technology in real time.`,
  },
  {
    id: 'after-trial',
    category: 'trial',
    badge: 'Zero Commitment',
    question: 'What happens when our 30-day free trial concludes?',
    answer:
      'At the end of your 30 days, you can choose to transition into our tailored Starter or Enterprise plan based on your inbound call volume. If you decide not to continue, your access simply ends without any automated billing or penalty.',
  },
];

interface FAQSectionProps {
  onClaimTrial?: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onClaimTrial }) => {
  // Open first item by default
  const [openIds, setOpenIds] = useState<string[]>(['trial-inclusion']);
  const [activeFilter, setActiveFilter] = useState<'all' | 'trial' | 'technology' | 'security' | 'setup'>('all');

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredItems = activeFilter === 'all'
    ? FAQ_ITEMS
    : FAQ_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section id="faq" className="relative overflow-hidden w-full max-w-full py-14 sm:py-20 lg:py-28 border-t border-purple-900/30">
      {/* Background radial lighting */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[380px] w-[90vw] max-w-[700px] -translate-x-1/2 rounded-full bg-purple-700/10 blur-[120px]" />
      
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-950/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-purple-300 backdrop-blur-md mb-3">
            <HelpCircle className="h-3.5 w-3.5 text-purple-400 shrink-0" />
            <span>Got Questions? We Have Answers</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
            Frequently Asked Questions
          </h2>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-purple-200/80 max-w-2xl mx-auto leading-relaxed [text-wrap:balance]">
            Everything you need to know about our 30-Day Free Trial, autonomous voice receptionists, security audits, and rapid 48-hour onboarding.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {[
            { id: 'all', label: 'All Questions' },
            { id: 'trial', label: '30-Day Trial' },
            { id: 'technology', label: 'Voice AI' },
            { id: 'security', label: 'Data Security' },
            { id: 'setup', label: 'Setup & Onboarding' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as typeof activeFilter)}
              className={`rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40 border border-purple-400/40'
                  : 'bg-purple-950/40 text-purple-300 hover:text-white hover:bg-purple-900/50 border border-purple-800/30'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="mt-8 sm:mt-10 space-y-3 sm:space-y-4">
          {filteredItems.map((item, index) => {
            const isOpen = openIds.includes(item.id);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'border-purple-500/50 bg-[#120629]/95 shadow-[0_4px_25px_-5px_rgba(147,51,234,0.25)]'
                    : 'border-purple-800/30 bg-[#0e0420]/70 hover:border-purple-700/50 hover:bg-[#120626]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 p-4 sm:p-5 sm:px-6 text-left cursor-pointer min-h-[56px]"
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0 pr-2">
                    {item.badge && (
                      <span className="hidden sm:inline-flex shrink-0 items-center rounded-md bg-purple-900/60 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-purple-300 border border-purple-700/40">
                        {item.badge}
                      </span>
                    )}
                    <span className="font-display text-sm sm:text-base md:text-lg font-bold text-white leading-snug">
                      {item.question}
                    </span>
                  </div>

                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-950/60 text-purple-300 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-purple-600 text-white border-purple-400' : ''
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="border-t border-purple-900/40 px-4 sm:px-6 pb-5 pt-3 text-xs sm:text-sm leading-relaxed text-purple-200/90">
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Dual Conversion CTA Bridge Inside FAQ */}
        <div className="mt-10 sm:mt-14 rounded-2xl sm:rounded-3xl border border-purple-500/35 bg-gradient-to-br from-[#1c083b] via-[#120526] to-[#0a0319] p-6 sm:p-8 md:p-10 shadow-[0_10px_40px_-10px_rgba(168,85,247,0.3)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 rounded-lg bg-purple-900/60 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-purple-300 border border-purple-700/50 mb-2">
                <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                <span>Ready to Transform Your Customer Operations?</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                Start your 30-day trial or talk to our live AI Receptionist right now.
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-purple-200/80 leading-relaxed">
                No credit card required. Experience sub-650ms natural conversations live over the phone, or get your dedicated system deployed in under 48 hours.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={COMPANY_INFO.phoneTel}
                className="glow-btn inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-500 px-5 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98] min-h-[48px] text-center"
              >
                <Phone className="h-4 w-4 fill-current shrink-0" />
                <span>Call Now: {COMPANY_INFO.phone}</span>
              </a>

              <button
                type="button"
                onClick={onClaimTrial}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-400/40 bg-purple-950/60 hover:bg-purple-900/70 px-5 py-3.5 text-xs sm:text-sm font-bold text-white transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer min-h-[48px] text-center"
              >
                <span>Claim 30-Day Free Trial</span>
                <ArrowRight className="h-4 w-4 text-purple-400 shrink-0" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
