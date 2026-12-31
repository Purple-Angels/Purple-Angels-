import React, { useState, useMemo } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Zap, Clock, ShieldCheck, ArrowRight, Calculator, TrendingUp, BarChart3, Layers, Phone, PhoneCall, Sparkles, Copy, Check } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

// Framer-motion scroll-triggered animation variants
const roiSectionHeaderVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const pillarsContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const pillarCardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const bridgeContainerVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const calculatorCardVariants: Variants = {
  hidden: { opacity: 0, y: 35, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

const calculatorChildVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';

interface ValuePillarsAndRoiProps {
  onStartTrial: () => void;
}

export const ValuePillarsAndRoi: React.FC<ValuePillarsAndRoiProps> = ({ onStartTrial }) => {
  // ROI Calculator states
  const [hoursAutomatedPerWeek, setHoursAutomatedPerWeek] = useState<number>(45);
  const [hourlyWage, setHourlyWage] = useState<number>(40);
  const [chartView, setChartView] = useState<'cumulative' | 'monthly'>('cumulative');
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);

  const handleCopyPhone = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(COMPANY_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  // Preset scenarios
  const applyPreset = (hours: number, wage: number) => {
    setHoursAutomatedPerWeek(hours);
    setHourlyWage(wage);
  };

  // Financial impact calculations
  const weeklyHours = hoursAutomatedPerWeek;
  const monthlyHours = Math.round(weeklyHours * 4.33);
  const monthlyCostTraditional = Math.round(monthlyHours * hourlyWage);
  const sentineilEstimatedMonthlyCost = Math.round(monthlyCostTraditional * 0.18); // ~82% gross savings
  const netMonthlySavings = monthlyCostTraditional - sentineilEstimatedMonthlyCost;
  const annualCostSaved = netMonthlySavings * 12;

  // Real-time chart data projection across 6 months
  const chartData = useMemo(() => {
    const months = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'];
    return months.map((month, index) => {
      const multiplier = index + 1;
      return {
        month,
        fullMonth: `Month ${multiplier}`,
        // Cumulative view
        cumulativeTraditional: monthlyCostTraditional * multiplier,
        cumulativeSentineil: sentineilEstimatedMonthlyCost * multiplier,
        cumulativeSavings: netMonthlySavings * multiplier,
        // Monthly view
        monthlyTraditional: monthlyCostTraditional,
        monthlySentineil: sentineilEstimatedMonthlyCost,
        monthlySavings: netMonthlySavings,
        hoursReclaimed: monthlyHours * multiplier,
      };
    });
  }, [monthlyCostTraditional, sentineilEstimatedMonthlyCost, netMonthlySavings, monthlyHours]);

  // Custom tooltips
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const monthLabel = payload[0]?.payload?.fullMonth || label;
      return (
        <div className="rounded-xl border border-purple-500/40 bg-[#0e0420]/95 p-3 sm:p-3.5 shadow-2xl backdrop-blur-md text-xs max-w-[240px]">
          <p className="font-semibold text-white mb-2 border-b border-purple-800/40 pb-1 font-display">
            {monthLabel} Timeline Analysis
          </p>
          <div className="space-y-1.5">
            {payload.map((entry: any, index: number) => (
              <div key={`tooltip-${index}`} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 text-purple-200/90 text-[11px] truncate">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="truncate">{entry.name}:</span>
                </span>
                <span className="font-mono font-bold text-white tabular-nums text-[11px] shrink-0">
                  ${entry.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <section id="roi-calculator" className="relative py-12 sm:py-20 lg:py-28 border-t border-purple-900/30">
      {/* Background glow */}
      <div className="pointer-events-none absolute right-1/4 top-1/3 -z-10 h-80 w-80 rounded-full bg-purple-700/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Entrance */}
        <motion.div
          variants={roiSectionHeaderVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="text-xs font-semibold uppercase tracking-wider text-purple-400">
            03. Core Value Pillars &amp; Financial Impact
          </div>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Autonomous Economics Built for ROI
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-purple-200/80 leading-relaxed">
            Replace manual call queues, dropped prospect inquiries, and fragmented workflows with an always-on autonomous workforce.
          </p>
        </motion.div>

        {/* Three Core Value Pillars with Staggered Scroll Entrance */}
        <motion.div
          variants={pillarsContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-10 sm:mt-14 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3"
        >
          {/* Pillar 1: Speed to Deployment */}
          <motion.div
            variants={pillarCardVariants}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 relative flex flex-col justify-between border-purple-500/40 shadow-[0_0_35px_rgba(168,85,247,0.18)] ring-1 ring-purple-500/30"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-purple-900/50 text-purple-300 border border-purple-700/40">
                  <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-purple-400" />
                </div>
                <span className="rounded-full bg-purple-900/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-purple-300 border border-purple-600/50">
                  &lt; 48-Hour Guarantee
                </span>
              </div>
              <h3 className="mt-5 sm:mt-6 font-display text-lg sm:text-xl font-bold text-white">
                Speed to Deployment
              </h3>
              <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm leading-relaxed text-purple-200/80">
                Forget traditional 6-month enterprise onboarding. Sentineil AI ingests your brand documentation, FAQs, and business rules to deploy customized voice and chat agents in under 48 hours.
              </p>
            </div>
            
            <div className="mt-5 sm:mt-6 pt-4 border-t border-purple-900/40 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-purple-400">
                <span>Deployment Time:</span>
                <span className="font-bold text-white">&lt; 48 Hours Turnkey</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={onStartTrial}
                  className="glow-btn flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-3 py-2 text-xs font-bold text-white hover:opacity-95 transition-all cursor-pointer shadow-md"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>Claim Free Trial</span>
                </button>
                <a
                  href={COMPANY_INFO.phoneTel}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-purple-500/40 bg-purple-950/60 px-3 py-2 text-xs font-bold text-purple-200 hover:bg-purple-900/50 hover:text-white transition-all text-center"
                >
                  <Phone className="h-3 w-3 text-purple-400" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Pillar 2: 24/7 Scalability */}
          <motion.div
            variants={pillarCardVariants}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 relative flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-purple-900/50 text-purple-300 border border-purple-700/40">
                <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-purple-400" />
              </div>
              <h3 className="mt-5 sm:mt-6 font-display text-lg sm:text-xl font-bold text-white">
                24/7 Autonomous Scalability
              </h3>
              <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm leading-relaxed text-purple-200/80">
                Handle 1 call or simultaneously field 5,000 inbound conversations during peak campaigns without busy tones, hold music, or expensive overtime staffing. 100% lead pickup rate.
              </p>
            </div>
            <div className="mt-5 sm:mt-6 pt-4 border-t border-purple-900/40 text-xs font-mono text-purple-400">
              Concurrency: Auto-Scaling Cluster
            </div>
          </motion.div>

          {/* Pillar 3: Enterprise Security */}
          <motion.div
            variants={pillarCardVariants}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 relative flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-purple-900/50 text-purple-300 border border-purple-700/40">
                <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6 text-purple-400" />
              </div>
              <h3 className="mt-5 sm:mt-6 font-display text-lg sm:text-xl font-bold text-white">
                Enterprise-Grade Security
              </h3>
              <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm leading-relaxed text-purple-200/80">
                Architected with strict data tenant isolation, TLS 1.3 encryption, prompt-injection defense layers, and role-based access control. Compliant with HIPAA, GDPR, and enterprise audits.
              </p>
            </div>
            <div className="mt-5 sm:mt-6 pt-4 border-t border-purple-900/40 text-xs font-mono text-purple-400">
              Compliance: SOC 2 &amp; Continuous Audit
            </div>
          </motion.div>

        </motion.div>

        {/* Dedicated Fast-Action Conversion Bridge: Claim Free Trial & Call Now Phone Number */}
        <motion.div
          variants={bridgeContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-8 sm:mt-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            
            {/* Box 1: Claim Free Trial Box */}
            <motion.div
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="relative overflow-hidden rounded-2xl border border-purple-500/40 bg-gradient-to-br from-[#1c083b] via-[#120526] to-[#0a0319] p-5 sm:p-7 shadow-[0_10px_40px_-10px_rgba(168,85,247,0.3)] flex flex-col justify-between"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-purple-600/20 blur-2xl" />
              
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-purple-900/60 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-purple-300 border border-purple-700/50">
                    <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                    <span>Customer Fast-Track</span>
                  </div>
                  <span className="text-xs font-mono text-purple-300/80">30 Days Free</span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
                  Claim Your 30-Day Free Trial
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-purple-200/80 leading-relaxed">
                  Start testing our autonomous AI workforce and security auditor immediately. Turnkey setup takes less than 48 hours with zero credit card required.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-purple-800/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onStartTrial}
                  className="glow-btn flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer min-h-[44px]"
                >
                  <span>Claim Free Trial Access</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="text-[11px] text-purple-300/70 text-center sm:text-left font-medium">
                  ✓ Zero credit card needed
                </div>
              </div>
            </motion.div>

            {/* Box 2: Direct Phone Number Box */}
            <motion.div
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="relative overflow-hidden rounded-2xl border border-indigo-500/40 bg-gradient-to-br from-[#120735] via-[#0b0424] to-[#070216] p-5 sm:p-7 shadow-[0_10px_40px_-10px_rgba(99,102,241,0.3)] flex flex-col justify-between"
            >
              <div className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 rounded-full bg-indigo-600/20 blur-2xl" />

              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-900/60 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-300 border border-indigo-700/50">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                    <span>Live Receptionist · Dial 24/7</span>
                  </div>
                  <span className="text-xs font-mono text-indigo-300/80">&lt;650ms Latency</span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-extrabold text-white flex flex-wrap items-center gap-2">
                  <span>Call Us Now:</span>
                  <span className="font-mono text-purple-300">{COMPANY_INFO.phone}</span>
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-indigo-200/80 leading-relaxed">
                  Call from any phone right now to experience human-grade voice AI, ask technical questions, or have our live receptionist lock in your trial setup.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-indigo-800/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <a
                  href={COMPANY_INFO.phoneTel}
                  className="glow-btn flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] text-center min-h-[44px]"
                >
                  <PhoneCall className="h-4 w-4 fill-current" />
                  <span>Call {COMPANY_INFO.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-indigo-500/40 bg-indigo-950/50 px-3 py-3 text-xs font-semibold text-indigo-200 hover:bg-indigo-900/50 hover:text-white transition-all cursor-pointer min-h-[44px]"
                  title="Copy phone number"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-indigo-300" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

          </div>
        </motion.div>

        {/* Master Interactive ROI Calculator & Recharts Real-Time Data Visualization */}
        <motion.div
          variants={calculatorCardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-12 sm:mt-16 rounded-2xl sm:rounded-3xl border border-purple-500/30 bg-gradient-to-b from-[#13072c] via-[#0f0423] to-[#0a0319] p-4 sm:p-8 lg:p-12 shadow-2xl"
        >
          {/* Top Header & Presets */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-purple-900/40 pb-5 sm:pb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-400 mb-1">
                <Calculator className="h-4 w-4 shrink-0" />
                <span>Interactive Cost-Benefit Analysis</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white">
                Real-Time Operational Savings Projection
              </h3>
            </div>

            {/* Quick Scenario Buttons with comfortable touch targets */}
            <div className="flex flex-wrap items-center gap-2 pt-1 md:pt-0">
              <span className="text-xs text-purple-300/80 font-medium mr-1">Presets:</span>
              <button
                onClick={() => applyPreset(20, 35)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors border min-h-[36px] cursor-pointer ${
                  hoursAutomatedPerWeek === 20 && hourlyWage === 35
                    ? 'border-purple-400 bg-purple-800 text-white'
                    : 'border-purple-800/40 bg-purple-950/40 text-purple-300 hover:text-white'
                }`}
              >
                Small Team (20h)
              </button>
              <button
                onClick={() => applyPreset(45, 40)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors border min-h-[36px] cursor-pointer ${
                  hoursAutomatedPerWeek === 45 && hourlyWage === 40
                    ? 'border-purple-400 bg-purple-800 text-white'
                    : 'border-purple-800/40 bg-purple-950/40 text-purple-300 hover:text-white'
                }`}
              >
                Growth Scale (45h)
              </button>
              <button
                onClick={() => applyPreset(120, 55)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors border min-h-[36px] cursor-pointer ${
                  hoursAutomatedPerWeek === 120 && hourlyWage === 55
                    ? 'border-purple-400 bg-purple-800 text-white'
                    : 'border-purple-800/40 bg-purple-950/40 text-purple-300 hover:text-white'
                }`}
              >
                Enterprise (120h)
              </button>
            </div>
          </div>

          {/* Calculator Controls + Metric Cards Grid */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            
            {/* Left 6 cols: Dual Interactive Sliders */}
            <motion.div variants={calculatorChildVariants} className="lg:col-span-6 space-y-5 sm:space-y-6">
              {/* Slider 1: Hours automated per week */}
              <div className="space-y-2.5 sm:space-y-3">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-medium text-purple-200">Hours Automated Per Week:</span>
                  <span className="font-mono text-sm sm:text-base font-bold text-white tabular-nums bg-purple-950/60 px-2.5 sm:px-3 py-1 rounded-lg border border-purple-700/40">
                    {hoursAutomatedPerWeek} hrs/week
                  </span>
                </div>

                <input
                  type="range"
                  min="10"
                  max="160"
                  step="5"
                  value={hoursAutomatedPerWeek}
                  onChange={(e) => setHoursAutomatedPerWeek(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer h-3 sm:h-2 bg-purple-950 rounded-lg touch-pan-x"
                  aria-label="Hours automated per week"
                />

                <div className="flex justify-between text-[10px] sm:text-[11px] text-purple-400/70 font-mono">
                  <span>10 hrs (Part-time)</span>
                  <span>40 hrs (1 Rep)</span>
                  <span>160 hrs (Multi-shift)</span>
                </div>
              </div>

              {/* Slider 2: Average Hourly Staffing Cost */}
              <div className="space-y-2.5 sm:space-y-3">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-medium text-purple-200">Avg. Rep / Staffing Cost:</span>
                  <span className="font-mono text-sm sm:text-base font-bold text-white tabular-nums bg-purple-950/60 px-2.5 sm:px-3 py-1 rounded-lg border border-purple-700/40">
                    ${hourlyWage} / hour
                  </span>
                </div>

                <input
                  type="range"
                  min="20"
                  max="100"
                  step="5"
                  value={hourlyWage}
                  onChange={(e) => setHourlyWage(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer h-3 sm:h-2 bg-purple-950 rounded-lg touch-pan-x"
                  aria-label="Average representative hourly wage"
                />

                <div className="flex justify-between text-[10px] sm:text-[11px] text-purple-400/70 font-mono">
                  <span>$20/hr (Entry CSR)</span>
                  <span>$40/hr (Avg B2B)</span>
                  <span>$100/hr (Specialist)</span>
                </div>
              </div>

              {/* Key Highlights Micro-strip */}
              <div className="grid grid-cols-2 gap-3 pt-1 sm:pt-2">
                <div className="rounded-xl bg-purple-950/40 p-3 sm:p-3.5 border border-purple-800/30">
                  <span className="text-[10px] sm:text-[11px] text-purple-300/80 block">Monthly Hours Reclaimed</span>
                  <span className="mt-1 font-mono text-lg sm:text-xl font-bold text-white tabular-nums">
                    {monthlyHours.toLocaleString()} hrs
                  </span>
                </div>
                <div className="rounded-xl bg-purple-950/40 p-3 sm:p-3.5 border border-purple-800/30">
                  <span className="text-[10px] sm:text-[11px] text-purple-300/80 block">Capacity Multiplier</span>
                  <span className="mt-1 font-mono text-lg sm:text-xl font-bold text-emerald-400 tabular-nums">
                    4.2x
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right 6 cols: Live Net Projections Summary Card */}
            <motion.div variants={calculatorChildVariants} className="lg:col-span-6">
              <div className="rounded-2xl border border-purple-500/30 bg-[#14082e]/90 p-5 sm:p-7 backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-purple-800/40 pb-3">
                  <span className="text-xs uppercase tracking-wider text-purple-300 font-semibold">
                    Net Impact Summary
                  </span>
                  <span className="text-xs font-mono text-emerald-400 font-semibold">
                    ~82% Cost Reduction
                  </span>
                </div>

                {/* Primary Metric: Estimated Net Monthly Savings */}
                <div className="mt-4 sm:mt-5 rounded-2xl bg-gradient-to-r from-purple-900/60 via-indigo-950/60 to-purple-900/60 p-4 sm:p-5 border border-purple-500/40">
                  <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-purple-300">
                    Net Monthly Operational Savings
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display font-extrabold text-3xl sm:text-4xl text-white font-mono tabular-nums">
                      ${netMonthlySavings.toLocaleString()}
                    </span>
                    <span className="text-xs text-purple-300">/ month net</span>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-purple-200/80 border-t border-purple-700/30 pt-3">
                    <span>Projected 12-Month Net Savings:</span>
                    <span className="font-mono font-bold text-emerald-300 tabular-nums">
                      ${annualCostSaved.toLocaleString()} / yr
                    </span>
                  </div>
                </div>

                {/* Lock-In Action */}
                <div className="mt-4 sm:mt-5">
                  <button
                    onClick={onStartTrial}
                    className="glow-btn flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 px-3.5 sm:px-4 py-3.5 text-xs sm:text-sm font-bold text-white transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer min-h-[48px] text-center"
                  >
                    <span className="hidden sm:inline">Lock In Your Savings — Start 30-Day Free Trial</span>
                    <span className="sm:hidden">Start 30-Day Free Trial</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Dynamic Recharts Visualization Section with Cross-Device Fluidity */}
          <motion.div variants={calculatorChildVariants} className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-purple-900/40">
            {/* Chart Mode Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
              <div>
                <h4 className="font-display text-sm sm:text-lg font-bold text-white flex items-center gap-2 [text-wrap:balance]">
                  <TrendingUp className="h-4 w-4 text-purple-400 shrink-0" />
                  <span>Real-Time Efficiency Gains Curve (6-Month Projection)</span>
                </h4>
                <p className="text-xs text-purple-300/80 mt-0.5">
                  Visualizes cumulative operational expenditure vs. autonomous efficiency as inputs adjust in real time.
                </p>
              </div>

              {/* View Toggle */}
              <div className="grid grid-cols-2 w-full sm:w-auto p-1 rounded-xl bg-purple-950/60 border border-purple-800/40 shrink-0">
                <button
                  onClick={() => setChartView('cumulative')}
                  className={`flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer min-h-[34px] ${
                    chartView === 'cumulative'
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'text-purple-300 hover:text-white'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline">Cumulative Savings</span>
                  <span className="sm:hidden">Cumulative</span>
                </button>
                <button
                  onClick={() => setChartView('monthly')}
                  className={`flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer min-h-[34px] ${
                    chartView === 'monthly'
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'text-purple-300 hover:text-white'
                  }`}
                >
                  <BarChart3 className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline">Monthly Comparison</span>
                  <span className="sm:hidden">Monthly</span>
                </button>
              </div>
            </div>

            {/* Recharts Canvas Container */}
            <div className="w-full min-w-0 max-w-full h-64 sm:h-72 md:h-80 rounded-2xl bg-[#090214]/80 p-1 sm:p-5 border border-purple-800/30 overflow-hidden">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                {chartView === 'cumulative' ? (
                  <AreaChart data={chartData} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                      </linearGradient>
                      <linearGradient id="colorTraditional" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#EC4899" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#EC4899" stopOpacity={0.0} />
                      </linearGradient>
                      <linearGradient id="colorSentineil" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#818CF8" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#818CF8" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>

                    <CartesianGrid strokeDasharray="3 3" stroke="#2E1065" opacity={0.4} />
                    <XAxis
                      dataKey="month"
                      stroke="#A855F7"
                      fontSize={11}
                      tickLine={false}
                      tick={{ fill: '#D8B4FE' }}
                    />
                    <YAxis
                      stroke="#A855F7"
                      fontSize={10}
                      tickLine={false}
                      tick={{ fill: '#D8B4FE' }}
                      tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                      width={38}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      verticalAlign="top"
                      height={36}
                      formatter={(val) => <span className="text-[11px] sm:text-xs text-purple-200">{val}</span>}
                    />

                    <Area
                      type="monotone"
                      dataKey="cumulativeTraditional"
                      name="Traditional Cost"
                      stroke="#EC4899"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorTraditional)"
                    />
                    <Area
                      type="monotone"
                      dataKey="cumulativeSavings"
                      name="Net Savings"
                      stroke="#10B981"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#colorSavings)"
                    />
                    <Area
                      type="monotone"
                      dataKey="cumulativeSentineil"
                      name="Sentineil AI"
                      stroke="#818CF8"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorSentineil)"
                    />
                  </AreaChart>
                ) : (
                  <BarChart data={chartData} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2E1065" opacity={0.4} />
                    <XAxis
                      dataKey="month"
                      stroke="#A855F7"
                      fontSize={11}
                      tickLine={false}
                      tick={{ fill: '#D8B4FE' }}
                    />
                    <YAxis
                      stroke="#A855F7"
                      fontSize={10}
                      tickLine={false}
                      tick={{ fill: '#D8B4FE' }}
                      tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                      width={38}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      verticalAlign="top"
                      height={36}
                      formatter={(val) => <span className="text-[11px] sm:text-xs text-purple-200">{val}</span>}
                    />

                    <Bar
                      dataKey="monthlyTraditional"
                      name="Manual Cost"
                      fill="#EC4899"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="monthlySavings"
                      name="Net Savings"
                      fill="#10B981"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="monthlySentineil"
                      name="Sentineil AI"
                      fill="#818CF8"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>

            <div className="mt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 text-[10px] sm:text-[11px] text-purple-300/70 font-mono">
              <span>* Projections recalculate in real-time based on your slider adjustments</span>
              <span>Net ROI Multiplier: 5.5x Capital Efficiency</span>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};
