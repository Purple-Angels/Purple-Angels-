import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Phone, ArrowRight, ShieldCheck, CheckCircle2, Copy, Check, Radio } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import heroImage from '../assets/images/hero_sentineil_core_1792131922643.jpg';

interface HeroProps {
  onScrollToTrial?: () => void;
}

// Framer-motion scroll-triggered animation variants
const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const heroImageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 32 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.15,
    },
  },
};

export const Hero: React.FC<HeroProps> = ({ onScrollToTrial }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(COMPANY_INFO.phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-14 sm:pt-14 sm:pb-20 md:pt-20 md:pb-32">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-b from-purple-600/18 via-indigo-600/10 to-transparent blur-[130px]" />
      <div className="pointer-events-none absolute top-1/3 -right-20 -z-10 h-80 w-80 rounded-full bg-purple-700/12 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          
          {/* Left Column: Hero Copy & Actions with Staggered Scroll-Triggered Entrance */}
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="lg:col-span-7"
          >
            {/* Minimal Kicker */}
            <motion.div
              variants={heroItemVariants}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300/90 mb-3 sm:mb-4"
            >
              <span>Sentineil AI · Live Voice &amp; Security Platform</span>
            </motion.div>

            {/* Punchy Headline - Minimal words, high impact */}
            <motion.h1
              variants={heroItemVariants}
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.12] [text-wrap:balance]"
            >
              Autonomous AI Workforces.{' '}
              <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-purple-200 bg-clip-text text-transparent">
                Zero Missed Calls.
              </span>
            </motion.h1>

            {/* Crisp 1-Sentence Subhead */}
            <motion.p
              variants={heroItemVariants}
              className="mt-3 sm:mt-5 text-base sm:text-lg text-purple-200/85 max-w-xl font-light leading-relaxed"
            >
              Autonomous AI Receptionists, Chiefs of Staff, Concierges, Sales Agents, and Security Auditing—live in under 48 hours.
            </motion.p>

            {/* Primary High-Impact Call Now & Trial CTAs */}
            <motion.div
              variants={heroItemVariants}
              className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
            >
              {/* Prominent Call Now Button */}
              <div className="relative group">
                <a
                  href={COMPANY_INFO.phoneTel}
                  className="glow-btn flex items-center justify-between gap-3 sm:gap-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 px-4 sm:px-6 py-3.5 sm:py-4 text-white shadow-xl hover:scale-[1.02] active:scale-[0.98] border border-purple-400/40 min-h-[52px]"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                      <Phone className="h-4 w-4 sm:h-5 sm:w-5 fill-current text-white animate-pulse" />
                    </span>
                    <div className="text-left">
                      <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-purple-200">
                        Call Now · Live 24/7
                      </div>
                      <div className="font-mono text-sm sm:text-base font-extrabold text-white tracking-wide">
                        {COMPANY_INFO.phone}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyPhone}
                    title="Copy phone number"
                    className="rounded-lg bg-white/10 p-2 text-purple-200 hover:bg-white/25 transition-colors shrink-0 cursor-pointer"
                    aria-label="Copy phone number"
                  >
                    {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
                  </button>
                </a>
              </div>

              {/* Secondary CTA: Free Trial */}
              <a
                href="#free-trial"
                onClick={(e) => {
                  if (onScrollToTrial) {
                    e.preventDefault();
                    onScrollToTrial();
                  }
                }}
                className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-purple-500/40 bg-purple-950/50 px-5 sm:px-6 py-3.5 sm:py-4 text-sm font-semibold text-purple-100 hover:bg-purple-900/60 hover:text-white transition-all min-h-[52px] text-center"
              >
                <span>Claim 30-Day Free Trial</span>
                <ArrowRight className="h-4 w-4 text-purple-400 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>

            {/* Minimal Proof Strip */}
            <motion.div
              variants={heroItemVariants}
              className="mt-6 sm:mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-purple-300/80 pt-4 sm:pt-5 border-t border-purple-900/40"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                <span>Zero Credit Card</span>
              </div>
              <span className="text-purple-700 hidden sm:inline" aria-hidden="true">·</span>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                <span>Live in &lt; 48 Hours</span>
              </div>
              <span className="text-purple-700 hidden sm:inline" aria-hidden="true">·</span>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-purple-300">&lt;650ms</span>
                <span>Voice Latency</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Hero Visual Asset with Glass HUD Card and Scroll Entrance */}
          <motion.div
            variants={heroImageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Subtle Ambient Aura */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-purple-600/30 via-indigo-600/20 to-purple-400/10 blur-xl opacity-75" />

              {/* Main Graphic Container */}
              <div className="relative overflow-hidden rounded-3xl border border-purple-500/30 bg-[#0f0622]/90 shadow-2xl">
                <img
                  src={heroImage}
                  alt="Sentineil AI Core Neural Sphere Visualizer"
                  className="h-64 sm:h-80 lg:h-96 w-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {/* Glass HUD Overlay Info */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090315] via-[#090315]/85 to-transparent p-4 sm:p-5 backdrop-blur-xs">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <Radio className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-300">
                          Sentineil AI
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-white">
                        AI Receptionist · Chief of Staff · Concierge · Security
                      </p>
                    </div>

                    <a
                      href={COMPANY_INFO.phoneTel}
                      className="glow-btn inline-flex items-center gap-1.5 rounded-xl bg-purple-600/90 hover:bg-purple-500 px-3 py-1.5 text-xs font-bold text-white shadow-md transition-all shrink-0"
                    >
                      <Phone className="h-3.5 w-3.5 fill-current" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
