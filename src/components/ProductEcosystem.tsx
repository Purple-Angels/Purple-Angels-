import React, { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Shield,
  Gamepad2,
  Cpu,
  CheckCircle2,
  BellRing,
  Check,
  Sparkles,
  Lock,
  Phone,
  PhoneCall,
  Briefcase,
  Crown,
  ShieldCheck,
  Zap,
  Megaphone,
  BarChart3,
  Target,
  HeartHandshake,
} from 'lucide-react';

const sectionHeaderVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const showcaseContainerVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerGridVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const cardItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

import sentineilWorkforceImg from '../assets/images/sentineil_workforce_ui_1792131923075.jpg';
import sentineilSecurityImg from '../assets/images/sentineil_security_matrix_1792131923897.jpg';
import gamesImg from '../assets/images/nextgen_ai_games_voxel_1792131924420.jpg';
import aiChiefStaffImg from '../assets/images/ai_chief_staff_1792307600052.jpg';
import aiConciergeImg from '../assets/images/ai_concierge_1792307614612.jpg';
import aiBrandManagerImg from '../assets/images/ai_brand_manager_1792311036365.jpg';
import aiInsightAnalystImg from '../assets/images/ai_insight_analyst_1792311037596.jpg';
import aiSalesAgentImg from '../assets/images/ai_sales_agent_1792311038517.jpg';
import aiSuccessManagerImg from '../assets/images/ai_success_manager_1792311037598.jpg';
import { COMPANY_INFO, CASE_STUDIES, SENTINEIL_PRODUCTS } from '../data/companyData';
import { saveWaitlistToFirestore } from '../firebase';

interface ProductEcosystemProps {
  onClaimTrial: () => void;
}

type SentineilTab =
  | 'receptionist'
  | 'chief-of-staff'
  | 'concierge'
  | 'security-auditor'
  | 'brand-manager'
  | 'insight-analyst'
  | 'sales-agent'
  | 'success-manager';

interface TabConfig {
  id: SentineilTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PRODUCT_TABS: TabConfig[] = [
  { id: 'receptionist', label: 'AI Receptionist', icon: Bot },
  { id: 'chief-of-staff', label: 'AI Chief of Staff', icon: Briefcase },
  { id: 'concierge', label: 'AI Concierge', icon: Crown },
  { id: 'security-auditor', label: 'AI Security Auditor', icon: Shield },
  { id: 'brand-manager', label: 'AI Brand Manager', icon: Megaphone },
  { id: 'insight-analyst', label: 'AI Insight Analyst', icon: BarChart3 },
  { id: 'sales-agent', label: 'AI Sales Agent', icon: Target },
  { id: 'success-manager', label: 'AI Success Manager', icon: HeartHandshake },
];

export const ProductEcosystem: React.FC<ProductEcosystemProps> = ({ onClaimTrial }) => {
  const [activeTab, setActiveTab] = useState<SentineilTab>('receptionist');
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifiedProduct, setNotifiedProduct] = useState<string | null>(null);
  const [notificationSuccess, setNotificationSuccess] = useState(false);

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (notifyEmail && notifyEmail.includes('@')) {
      const waitlistEntry = {
        email: notifyEmail.trim(),
        product: notifiedProduct || 'General Ecosystem Waitlist',
        createdAt: new Date().toISOString(),
      };

      try {
        await saveWaitlistToFirestore(waitlistEntry);
      } catch (err) {
        console.warn('Waitlist firestore save note:', err);
      }

      setNotificationSuccess(true);
      setTimeout(() => {
        setNotifiedProduct(null);
        setNotificationSuccess(false);
        setNotifyEmail('');
      }, 2600);
    }
  };

  const getProductImage = (tab: SentineilTab) => {
    switch (tab) {
      case 'receptionist':
        return sentineilWorkforceImg;
      case 'chief-of-staff':
        return aiChiefStaffImg;
      case 'concierge':
        return aiConciergeImg;
      case 'security-auditor':
        return sentineilSecurityImg;
      case 'brand-manager':
        return aiBrandManagerImg;
      case 'insight-analyst':
        return aiInsightAnalystImg;
      case 'sales-agent':
        return aiSalesAgentImg;
      case 'success-manager':
        return aiSuccessManagerImg;
    }
  };

  const getProductAlt = (tab: SentineilTab) => {
    switch (tab) {
      case 'receptionist':
        return 'Sentineil AI Receptionist Voice Center';
      case 'chief-of-staff':
        return 'Sentineil AI Chief of Staff Executive Command';
      case 'concierge':
        return 'Sentineil AI Concierge VIP Hospitality Suite';
      case 'security-auditor':
        return 'Sentineil AI Security Auditor Matrix';
      case 'brand-manager':
        return 'Sentineil AI Brand Manager Sentiment & Campaign Dashboard';
      case 'insight-analyst':
        return 'Sentineil AI Insight Analyst Predictive Intelligence Command';
      case 'sales-agent':
        return 'Sentineil AI Sales Agent Autonomous Deal Cockpit';
      case 'success-manager':
        return 'Sentineil AI Success Manager Client Health Hub';
    }
  };

  const selectedProduct = SENTINEIL_PRODUCTS.find((p) => p.id === activeTab) || SENTINEIL_PRODUCTS[0];

  return (
    <section id="sentineil-ai" className="relative py-12 sm:py-20 lg:py-28">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute top-1/2 left-0 -z-10 h-96 w-96 -translate-y-1/2 rounded-full bg-purple-900/10 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={sectionHeaderVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="max-w-3xl"
        >
          <div className="text-xs font-semibold uppercase tracking-wider text-purple-400">
            01. Flagship Platform Architecture
          </div>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Sentineil AI Platform &amp; Products
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-purple-200/80 leading-relaxed">
            Our flagship enterprise software powers eight specialized autonomous agents—<span className="text-white font-medium">AI Receptionist</span>, <span className="text-white font-medium">AI Chief of Staff</span>, <span className="text-white font-medium">AI Concierge</span>, <span className="text-white font-medium">AI Security Auditor</span>, <span className="text-white font-medium">AI Brand Manager</span>, <span className="text-white font-medium">AI Insight Analyst</span>, <span className="text-white font-medium">AI Sales Agent</span>, and <span className="text-white font-medium">AI Success Manager</span>.
          </p>
        </motion.div>

        {/* Interactive Product Tabbed Showcase with Scroll Entrance */}
        <motion.div
          variants={showcaseContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-8 sm:mt-12 overflow-hidden rounded-2xl sm:rounded-3xl border border-purple-500/30 bg-[#0f0622] shadow-2xl"
        >
          {/* Product Tabs Navigation - Clean 2x4 Grid for all 8 Sentineil AI Agents */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-purple-900/40 bg-purple-950/40 p-2 sm:p-2.5 gap-1.5 sm:gap-2">
            {PRODUCT_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-2 rounded-xl py-2.5 sm:py-3 px-2.5 sm:px-3 text-xs sm:text-[13px] font-bold transition-all min-h-[44px] cursor-pointer text-center ${
                    isSelected
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-950/60'
                      : 'text-purple-300 hover:text-white hover:bg-purple-900/30'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="leading-tight">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Col: Product Capabilities & Value Details with AnimatePresence */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between p-5 sm:p-8 lg:p-10 lg:col-span-6 min-w-0"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-purple-500/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-purple-300 border border-purple-500/30">
                      {selectedProduct.category}
                    </span>
                    <span className="rounded-md bg-indigo-500/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-300 border border-indigo-500/30">
                      {selectedProduct.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                    {selectedProduct.name}
                  </h3>
                  <div className="mt-1 text-xs sm:text-sm font-semibold text-purple-300">
                    {selectedProduct.tagline}
                  </div>

                  <p className="mt-3 text-xs sm:text-sm md:text-base leading-relaxed text-purple-200/85">
                    {selectedProduct.description}
                  </p>

                  {/* Performance Metric Pill */}
                  <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-purple-950/60 px-3.5 py-2 border border-purple-700/40 text-xs font-mono text-purple-200">
                    <Zap className="h-3.5 w-3.5 text-yellow-400 shrink-0" />
                    <span>{selectedProduct.metrics}</span>
                  </div>

                  {/* Key Capability Highlights */}
                  <div className="mt-6 space-y-3 sm:space-y-3.5">
                    {selectedProduct.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-purple-400 shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-purple-200/90 leading-snug">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons Row */}
                <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-purple-900/40">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      onClick={onClaimTrial}
                      className="glow-btn flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 px-5 py-3.5 text-xs sm:text-sm font-bold text-white shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer min-h-[48px] text-center"
                    >
                      <span>Claim 30-Day Free Trial</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>

                    {activeTab === 'receptionist' ? (
                      <a
                        href={COMPANY_INFO.phoneTel}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-500/40 bg-purple-950/60 px-4 py-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-purple-900/60 transition-all min-h-[48px]"
                      >
                        <PhoneCall className="h-4 w-4 text-purple-400 shrink-0" />
                        <span>Test Live Call: {COMPANY_INFO.phone}</span>
                      </a>
                    ) : (
                      <a
                        href={COMPANY_INFO.phoneTel}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-500/40 bg-purple-950/60 px-4 py-3.5 text-xs sm:text-sm font-semibold text-purple-200 hover:text-white hover:bg-purple-900/60 transition-all min-h-[48px]"
                      >
                        <Phone className="h-4 w-4 text-purple-400 shrink-0" />
                        <span>Call to Consult: {COMPANY_INFO.phone}</span>
                      </a>
                    )}
                  </div>

                  <div className="mt-3 text-[11px] sm:text-xs text-purple-300/80">
                    <span className="font-semibold text-white">30 Days Free</span> · Zero Credit Card · Live in &lt;48 Hours
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Right Col: High-Res Interface Graphic with AnimatePresence */}
            <div className="relative min-h-[280px] sm:min-h-[380px] lg:col-span-6 lg:min-h-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeTab}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  src={getProductImage(activeTab)}
                  alt={getProductAlt(activeTab)}
                  className="h-full w-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0622] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0f0622] lg:via-transparent lg:to-transparent" />
            </div>
          </div>
        </motion.div>

        {/* 8-Product Platform Overview Cards with Staggered Scroll Entrance */}
        <motion.div
          variants={staggerGridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {SENTINEIL_PRODUCTS.map((prod) => {
            const isSelected = activeTab === prod.id;
            const tabMeta = PRODUCT_TABS.find((t) => t.id === prod.id);
            const CardIcon = tabMeta?.icon || Bot;
            return (
              <motion.div
                key={prod.id}
                variants={cardItemVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                onClick={() => setActiveTab(prod.id)}
                className={`glass-panel glass-panel-hover rounded-2xl p-5 cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'border-purple-400 bg-purple-950/60 ring-2 ring-purple-500/30'
                    : 'border-purple-800/30 hover:border-purple-600/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <CardIcon className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
                        {prod.badge}
                      </span>
                    </div>
                    {isSelected && (
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    )}
                  </div>

                  <h4 className="mt-2 font-display text-base sm:text-lg font-bold text-white">
                    {prod.name}
                  </h4>
                  <div className="text-[11px] text-purple-300/80 font-medium mt-0.5">
                    {prod.category}
                  </div>

                  <p className="mt-2.5 text-xs text-purple-200/80 leading-relaxed line-clamp-3">
                    {prod.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-purple-900/40 flex items-center justify-between text-xs">
                  <span className="font-mono text-[11px] text-purple-300">
                    {prod.metrics.split('·')[0].trim()}
                  </span>
                  <span className="font-semibold text-purple-400 hover:text-white transition-colors">
                    {isSelected ? 'Active View' : 'Inspect →'}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Quantified Evidence / Real Customer Case Studies with Scroll Entrance */}
        <motion.div
          variants={staggerGridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-12 sm:mt-16 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3"
        >
          {CASE_STUDIES.map((study, idx) => (
            <motion.div
              key={idx}
              variants={cardItemVariants}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="glass-panel rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-purple-800/30 text-xs"
            >
              <div className="font-mono text-purple-400 font-semibold uppercase tracking-wider text-[11px]">
                {study.company}
              </div>
              <div className="mt-2 font-display text-base sm:text-lg font-bold text-white tabular-nums">
                {study.metric}
              </div>
              <div className="mt-1 text-purple-300/70 font-mono text-[10px] sm:text-[11px]">
                {study.timeframe}
              </div>
              <p className="mt-2.5 text-purple-200/80 leading-relaxed text-[11px] sm:text-xs">
                {study.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Future Product Ecosystem (Incubation Lab) */}
        <div id="ecosystem" className="mt-16 sm:mt-20">
          <motion.div
            variants={sectionHeaderVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="mb-6 sm:mb-8"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-purple-400">
              02. Future Product Ecosystem
            </div>
            <h3 className="mt-1.5 sm:mt-2 font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
              Next-Gen Software in Development at Purple Angels Tech
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-purple-300/80 max-w-2xl">
              Expanding our autonomous foundation from enterprise operations into immersive procedural gaming and large-scale multi-agent simulation.
            </p>
          </motion.div>

          <motion.div
            variants={staggerGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2"
          >
            {/* Teaser 1: Next-Gen AI Games */}
            <motion.div
              variants={cardItemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="glass-panel glass-panel-hover flex flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-7"
            >
              <div>
                <div className="relative h-48 sm:h-56 w-full overflow-hidden rounded-xl border border-purple-500/20 bg-purple-950/40">
                  <img
                    src={gamesImg}
                    alt="Next-Gen AI Games Voxel Kingdom Render"
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 rounded-lg bg-purple-950/80 px-2.5 py-1 text-xs font-medium text-purple-300 backdrop-blur-md border border-purple-500/30">
                    In Incubation
                  </div>
                </div>

                <div className="mt-5 sm:mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-400">
                  <Gamepad2 className="h-4 w-4 shrink-0" />
                  <span>Interactive Entertainment</span>
                </div>

                <h4 className="mt-1.5 sm:mt-2 font-display text-lg sm:text-xl font-bold text-white">
                  Next-Gen AI Games
                </h4>

                <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm leading-relaxed text-purple-200/80">
                  Immersive, intelligent 3D voxel sandboxes and interactive entertainment featuring emergent NPC psychology, evolving world states, and procedurally synthesized generative lore.
                </p>

                <div className="mt-3.5 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-purple-300/80">
                  <span className="rounded-md bg-purple-900/40 px-2.5 py-1 border border-purple-800/40">Emergent NPC Cognition</span>
                  <span className="rounded-md bg-purple-900/40 px-2.5 py-1 border border-purple-800/40">3D Voxel Engine</span>
                  <span className="rounded-md bg-purple-900/40 px-2.5 py-1 border border-purple-800/40">Generative Narrative</span>
                </div>
              </div>

              <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-purple-900/40">
                <button
                  onClick={() => setNotifiedProduct('Next-Gen AI Games')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-purple-300 hover:text-white transition-colors cursor-pointer py-1"
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>Join Game Studio Waitlist &rarr;</span>
                </button>
              </div>
            </motion.div>

            {/* Teaser 2: Enterprise AI Automation Multi-Agent Fabric */}
            <motion.div
              variants={cardItemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="glass-panel glass-panel-hover flex flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-7"
            >
              <div>
                <div className="relative h-48 sm:h-56 w-full overflow-hidden rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-950 via-[#150730] to-indigo-950 flex items-center justify-center p-6">
                  <div className="text-center">
                    <div className="mx-auto flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-purple-600/30 text-purple-300 border border-purple-500/40 mb-3">
                      <Cpu className="h-6 w-6 sm:h-7 sm:w-7 text-purple-400" />
                    </div>
                    <div className="font-display text-xs sm:text-sm font-bold text-white">Multi-Agent Enterprise Mesh</div>
                    <div className="text-[10px] sm:text-[11px] text-purple-300/80 mt-1 font-mono">Autonomous Cross-ERP Process Routing</div>
                  </div>

                  <div className="absolute top-3 right-3 rounded-lg bg-purple-950/80 px-2.5 py-1 text-xs font-medium text-purple-300 backdrop-blur-md border border-purple-500/30">
                    Enterprise Custom
                  </div>
                </div>

                <div className="mt-5 sm:mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-400">
                  <Cpu className="h-4 w-4 shrink-0" />
                  <span>Autonomous Orchestration</span>
                </div>

                <h4 className="mt-1.5 sm:mt-2 font-display text-lg sm:text-xl font-bold text-white">
                  Enterprise AI Automation
                </h4>

                <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm leading-relaxed text-purple-200/80">
                  High-throughput autonomous business logic connecting legacy ERPs, internal SQL databases, and automated human-in-the-loop escalation systems without engineering bottlenecks.
                </p>

                <div className="mt-3.5 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-purple-300/80">
                  <span className="rounded-md bg-purple-900/40 px-2.5 py-1 border border-purple-800/40">ERP &amp; Data Fabric</span>
                  <span className="rounded-md bg-purple-900/40 px-2.5 py-1 border border-purple-800/40">Multi-Agent Swarms</span>
                  <span className="rounded-md bg-purple-900/40 px-2.5 py-1 border border-purple-800/40">Human-In-The-Loop</span>
                </div>
              </div>

              <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-purple-900/40">
                <button
                  onClick={() => setNotifiedProduct('Enterprise AI Automation')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-purple-300 hover:text-white transition-colors cursor-pointer py-1"
                >
                  <BellRing className="h-3.5 w-3.5 shrink-0" />
                  <span>Request Custom Enterprise Briefing &rarr;</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Modal for Product Notifications */}
        {notifiedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="w-full max-w-md rounded-2xl border border-purple-500/40 bg-[#12072b] p-5 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
              <h4 className="font-display text-base sm:text-lg font-bold text-white">
                Early Access: {notifiedProduct}
              </h4>
              <p className="mt-2 text-xs text-purple-200/80 leading-relaxed">
                Get notified first when private briefings and alpha slots open for our upcoming software release.
              </p>

              {notificationSuccess ? (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-950/60 p-4 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>You are on the priority list. We will reach out upon private release.</span>
                </div>
              ) : (
                <form onSubmit={handleNotifySubmit} className="mt-4 space-y-3">
                  <input
                    type="email"
                    required
                    value={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.value)}
                    placeholder="Enter your corporate work email"
                    className="w-full rounded-xl border border-purple-700/50 bg-purple-950/60 px-4 py-2.5 text-base sm:text-sm text-white placeholder-purple-400/50 focus:border-purple-400 focus:outline-none min-h-[44px]"
                  />
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setNotifiedProduct(null)}
                      className="rounded-xl px-4 py-2 text-xs font-medium text-purple-300 hover:text-white cursor-pointer min-h-[40px]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-purple-600 px-4 py-2 text-xs font-bold text-white hover:bg-purple-500 cursor-pointer min-h-[40px]"
                    >
                      Notify Me
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
