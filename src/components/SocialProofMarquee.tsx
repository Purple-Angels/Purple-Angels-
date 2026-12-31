import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, Clock, ShieldCheck, Zap } from 'lucide-react';

export const SocialProofMarquee: React.FC = () => {
  // Live counter states that tick naturally in real-time
  const [hoursAutomated, setHoursAutomated] = useState<number>(2948120);
  const [agentsDeployed] = useState<number>(1842);

  useEffect(() => {
    // Subtle real-time increment to reflect active enterprise call workloads
    const interval = setInterval(() => {
      setHoursAutomated((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const logos = [
    { name: 'Apex Logistics', label: 'APEX LOGISTICS', symbol: '▲' },
    { name: 'Sovereign Capital', label: 'SOVEREIGN CAPITAL', symbol: '◆' },
    { name: 'Vantage Health Systems', label: 'VANTAGE HEALTH', symbol: '✚' },
    { name: 'Nexus Mobility', label: 'NEXUS AUTOMOTIVE', symbol: '◈' },
    { name: 'Lumina Data Labs', label: 'LUMINA CLOUD', symbol: '◉' },
    { name: 'Veridian Systems', label: 'VERIDIAN ENTERPRISE', symbol: '◼' },
    { name: 'Paladin Security', label: 'PALADIN GLOBAL', symbol: '🛡' },
    { name: 'Kinetix Global', label: 'KINETIX NETWORKS', symbol: '⬢' },
  ];

  return (
    <section className="relative overflow-hidden py-10 sm:py-14 border-y border-purple-900/30 bg-[#080214]/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Live Operational Counters Grid */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 pb-8 sm:pb-12 border-b border-purple-900/30"
        >
          {/* Metric 1 */}
          <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-purple-950/25 border border-purple-800/30 text-center">
            <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-purple-400">
              <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span>Agents Deployed</span>
            </div>
            <div className="mt-1.5 sm:mt-2 font-display text-xl sm:text-3xl lg:text-4xl font-extrabold text-white font-mono tabular-nums">
              {agentsDeployed.toLocaleString()}+
            </div>
            <div className="mt-1 text-[10px] sm:text-[11px] text-purple-300/70">
              Active across 14 enterprise sectors
            </div>
          </div>

          {/* Metric 2 */}
          <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-purple-950/25 border border-purple-800/30 text-center">
            <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-purple-400">
              <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span>Hours Automated</span>
            </div>
            <div className="mt-1.5 sm:mt-2 font-display text-xl sm:text-3xl lg:text-4xl font-extrabold text-white font-mono tabular-nums">
              {hoursAutomated.toLocaleString()}
            </div>
            <div className="mt-1 text-[10px] sm:text-[11px] text-emerald-400/90 font-mono">
              Live production telemetry
            </div>
          </div>

          {/* Metric 3 */}
          <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-purple-950/25 border border-purple-800/30 text-center">
            <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-purple-400">
              <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span>Resolution Rate</span>
            </div>
            <div className="mt-1.5 sm:mt-2 font-display text-xl sm:text-3xl lg:text-4xl font-extrabold text-white font-mono tabular-nums">
              99.4%
            </div>
            <div className="mt-1 text-[10px] sm:text-[11px] text-purple-300/70">
              Zero dropped customer queries
            </div>
          </div>

          {/* Metric 4 */}
          <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-purple-950/25 border border-purple-800/30 text-center">
            <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-purple-400">
              <Zap className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span>Average Response</span>
            </div>
            <div className="mt-1.5 sm:mt-2 font-display text-xl sm:text-3xl lg:text-4xl font-extrabold text-white font-mono tabular-nums">
              &lt; 650ms
            </div>
            <div className="mt-1 text-[10px] sm:text-[11px] text-purple-300/70">
              Full-duplex telephone audio
            </div>
          </div>
        </motion.div>

        {/* Section Label */}
        <div className="pt-8 sm:pt-10 text-center">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-purple-400/80">
            Trusted by Forward-Thinking Enterprise Teams &amp; Industry Leaders
          </p>
        </div>

        {/* Monochrome Logo Marquee with pause on hover/touch */}
        <div className="relative mt-6 sm:mt-7 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] active:[animation-play-state:paused] gap-8 sm:gap-14 md:gap-16 items-center">
            {[...logos, ...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="group flex items-center gap-2 opacity-40 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 cursor-default select-none"
              >
                <span className="text-sm sm:text-base text-purple-400 group-hover:scale-110 transition-transform">
                  {logo.symbol}
                </span>
                <span className="font-display text-[11px] sm:text-xs font-bold tracking-wider text-purple-200">
                  {logo.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
