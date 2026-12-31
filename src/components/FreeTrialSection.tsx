import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface FreeTrialSectionProps {
  onSuccessCallback?: (leadData: any) => void;
}

export const FreeTrialSection: React.FC<FreeTrialSectionProps> = () => {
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
          <div data-sentineil-form="vh-1nQeh1o0teyXAeZH5J6o3z1JYBk60"></div>
        </motion.div>

      </div>
    </section>
  );
};
