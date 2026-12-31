import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, PhoneCall, Volume2, VolumeX, Play, Pause, Copy, Check, MessageSquare, Headphones } from 'lucide-react';
import { COMPANY_INFO, AUDIO_SAMPLE_DIALOGS } from '../data/companyData';

export const DemoBanner: React.FC = () => {
  const [isPlayingSimulation, setIsPlayingSimulation] = useState(false);
  const [currentDialogIndex, setCurrentDialogIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(COMPANY_INFO.phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleSimulation = () => {
    if (isPlayingSimulation) {
      setIsPlayingSimulation(false);
      window.speechSynthesis?.cancel();
    } else {
      setIsPlayingSimulation(true);
      playSpeechStep(0);
    }
  };

  // Pre-load voices for natural human speech
  React.useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      const handleVoices = () => {
        window.speechSynthesis.getVoices();
      };
      window.speechSynthesis.onvoiceschanged = handleVoices;
      return () => {
        window.speechSynthesis?.cancel();
        window.speechSynthesis.onvoiceschanged = null;
      };
    }
  }, []);

  const playSpeechStep = (index: number) => {
    if (index >= AUDIO_SAMPLE_DIALOGS.length) {
      setIsPlayingSimulation(false);
      setCurrentDialogIndex(0);
      return;
    }

    setCurrentDialogIndex(index);
    const item = AUDIO_SAMPLE_DIALOGS[index];

    if (!isMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(item.text);
      
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        if (item.role === 'AI Receptionist') {
          // Warm, articulate, natural female or modern neural voice
          const receptionistVoice = voices.find((v) => 
            v.lang.startsWith('en') && 
            (v.name.includes('Natural') || v.name.includes('Google US English') || v.name.includes('Samantha') || v.name.includes('Jenny') || v.name.includes('Victoria') || v.name.includes('Karen') || v.name.includes('Zira'))
          ) || voices.find((v) => v.lang.startsWith('en'));
          if (receptionistVoice) utterance.voice = receptionistVoice;
          utterance.rate = 0.96; // Calm, articulate, natural human cadence
          utterance.pitch = 1.0; // Natural warm pitch (no robotic distortion)
        } else {
          // Natural conversational caller voice
          const callerVoice = voices.find((v) => 
            v.lang.startsWith('en') && 
            (v.name.includes('David') || v.name.includes('Daniel') || v.name.includes('Alex') || v.name.includes('Google UK English Male') || v.name.includes('Guy'))
          ) || voices.find((v) => v.lang.startsWith('en') && v.name !== utterance.voice?.name);
          if (callerVoice) utterance.voice = callerVoice;
          utterance.rate = 1.0;
          utterance.pitch = 0.98;
        }
      } else {
        utterance.rate = 0.98;
        utterance.pitch = 1.0;
      }
      
      utterance.onend = () => {
        setTimeout(() => {
          playSpeechStep(index + 1);
        }, 550);
      };
      
      utterance.onerror = () => {
        setTimeout(() => {
          playSpeechStep(index + 1);
        }, 2400);
      };

      window.speechSynthesis.speak(utterance);
    } else {
      // Fallback timer if muted or speech synthesis unavailable
      setTimeout(() => {
        playSpeechStep(index + 1);
      }, 3200);
    }
  };

  return (
    <section id="voice-demo" className="relative py-8 sm:py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner Container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-purple-500/30 bg-gradient-to-r from-[#14082e] via-[#0f0524] to-[#180a36] p-5 sm:p-8 lg:p-12 shadow-[0_10px_50px_-15px_rgba(147,51,234,0.25)]"
        >
          {/* Subtle Ambient Radial Pulse */}
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,0.15),transparent_65%)]" />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            
            {/* Left: Call Experience Card Title & Prompt requirement */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300 mb-3 sm:mb-4">
                <Headphones className="h-4 w-4 text-purple-400 shrink-0" />
                <span>Live Interactive Voice AI Demonstration</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                Experience our live Voice AI in real time.
              </h2>
              
              <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-purple-200/90">
                Call <span className="font-mono font-bold text-white tracking-wide">{COMPANY_INFO.phone}</span> right now from your phone to speak live with our company receptionist.
              </p>

              <p className="mt-2 text-xs sm:text-sm text-purple-300/80">
                Ask about Sentineil AI capabilities, test conversational latency under 650ms, inquire about custom enterprise integrations, or request your 30-day free trial on the call.
              </p>

              {/* Direct Call Button and Copy Action */}
              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href={COMPANY_INFO.phoneTel}
                  className="glow-btn inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-purple-500 via-indigo-600 to-purple-500 px-4 sm:px-6 py-3.5 sm:py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-xl transition-all hover:scale-[1.02] active:scale-95 min-h-[48px] text-center"
                >
                  <PhoneCall className="h-4 w-4 sm:h-5 sm:w-5 fill-current shrink-0" />
                  <span>Call {COMPANY_INFO.phone}</span>
                </a>

                <button
                  onClick={handleCopyPhone}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-purple-500/40 bg-purple-950/40 px-4 sm:px-5 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold text-purple-200 transition-all hover:bg-purple-900/50 hover:text-white cursor-pointer min-h-[48px]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-purple-400 shrink-0" />
                      <span>Copy Number</span>
                    </>
                  )}
                </button>
              </div>

              {/* Tips for callers */}
              <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2 text-xs text-purple-300/70">
                <span className="font-medium text-purple-200 block sm:inline">Try asking:</span>
                <span className="rounded-lg bg-purple-950/60 px-2.5 py-1 border border-purple-800/40 text-purple-300">
                  &ldquo;How does Sentineil AI scale?&rdquo;
                </span>
                <span className="rounded-lg bg-purple-950/60 px-2.5 py-1 border border-purple-800/40 text-purple-300">
                  &ldquo;Can you book a demo?&rdquo;
                </span>
                <span className="rounded-lg bg-purple-950/60 px-2.5 py-1 border border-purple-800/40 text-purple-300">
                  &ldquo;Tell me about your trial.&rdquo;
                </span>
              </div>
            </div>

            {/* Right: Active Call Simulator */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-purple-500/30 bg-[#0c0419]/90 p-4 sm:p-6 shadow-2xl backdrop-blur-md">
                
                {/* Active Call Header */}
                <div className="flex items-center justify-between border-b border-purple-900/40 pb-3 sm:pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-purple-600/30 text-purple-300 border border-purple-500/40 shrink-0">
                      <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <div>
                      <div className="text-[10px] sm:text-xs uppercase tracking-wider text-purple-400 font-semibold">Live Line</div>
                      <div className="font-mono text-xs sm:text-sm font-bold text-white">{COMPANY_INFO.phone}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="rounded-lg p-2 text-purple-300 hover:bg-purple-900/50 cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
                      title={isMuted ? "Unmute audio" : "Mute audio"}
                      aria-label="Toggle mute"
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                    <span className="text-[10px] sm:text-[11px] font-mono text-emerald-300 whitespace-nowrap">
                      Active 24/7
                    </span>
                  </div>
                </div>

                {/* Animated Voice Soundwave Visualization */}
                <div className="my-4 sm:my-6">
                  <div className="flex h-14 sm:h-16 items-center justify-center gap-1 sm:gap-1.5 px-3 sm:px-4 bg-purple-950/30 rounded-xl border border-purple-900/30 overflow-hidden">
                    {[14, 28, 48, 76, 92, 54, 32, 84, 100, 68, 40, 78, 90, 52, 34, 62, 86, 44, 26, 72].map((h, i) => (
                      <div
                        key={i}
                        className={`w-1 sm:w-1.5 rounded-full bg-gradient-to-t from-purple-600 to-indigo-400 shrink-0 ${isPlayingSimulation ? 'animate-wave-bar' : ''}`}
                        style={{
                          height: isPlayingSimulation ? undefined : `${h}%`,
                          animationDelay: `${(i * 0.08) % 1.2}s`,
                          transition: 'height 0.2s ease',
                        }}
                      />
                    ))}
                  </div>

                  <div className="mt-2 flex justify-between text-[10px] sm:text-[11px] text-purple-300/70 font-mono">
                    <span>Codec: HD Opus</span>
                    <span>Sub-650ms Latency</span>
                  </div>
                </div>

                {/* Simulated Dialogue Player */}
                <div className="rounded-xl border border-purple-800/40 bg-purple-950/50 p-3 sm:p-4">
                  <div className="flex items-center justify-between text-xs text-purple-300 mb-2">
                    <div className="flex items-center gap-1.5 font-semibold">
                      <MessageSquare className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                      <span>Audio Simulation</span>
                    </div>

                    <button
                      onClick={toggleSimulation}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-purple-700/60 hover:bg-purple-600 px-2.5 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer min-h-[32px]"
                    >
                      {isPlayingSimulation ? (
                        <>
                          <Pause className="h-3 w-3" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3 fill-current" />
                          <span>Listen Sample</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Transcript preview box */}
                  <div className="min-h-[60px] sm:min-h-[70px] text-xs">
                    <div className="font-semibold text-purple-200 mb-0.5">
                      {AUDIO_SAMPLE_DIALOGS[currentDialogIndex].role}:
                    </div>
                    <p className="text-purple-100/90 italic leading-relaxed text-[11px] sm:text-xs">
                      &ldquo;{AUDIO_SAMPLE_DIALOGS[currentDialogIndex].text}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Bottom Call Direct Link */}
                <div className="mt-3 sm:mt-4 text-center">
                  <a
                    href={COMPANY_INFO.phoneTel}
                    className="text-xs text-purple-400 hover:text-purple-300 underline underline-offset-4 font-medium transition-colors"
                  >
                    Click to place a real phone call now &rarr;
                  </a>
                </div>

              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
