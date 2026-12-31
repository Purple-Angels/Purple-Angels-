import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Phone, Sparkles, ArrowRight, Check, Volume2, VolumeX } from 'lucide-react';
import { COMPANY_INFO, KNOWLEDGE_BASE_ITEMS } from '../data/companyData';
import { PurpleAngelsLogo } from './PurpleAngelsLogo';
import { saveLeadToFirestore } from '../firebase';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  showLeadForm?: boolean;
}

export const KnowledgeBaseChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial-greeting',
      sender: 'ai',
      text: "Hi there! Welcome to Purple Angels Tech. I'm here to help you explore Sentineil AI, our flagship platform powering eight autonomous agents: AI Receptionist, AI Chief of Staff, AI Concierge, AI Security Auditor, AI Brand Manager, AI Insight Analyst, AI Sales Agent, and AI Success Manager. Ready to claim your 30-day free trial or learn more? Just ask! You can also dial our live receptionist right now at +1-307-263-6162.",
      timestamp: 'Just now',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // Clean speech synthesis helper with natural human voices
  const speakText = (text: string, msgId: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (speakingMessageId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMessageId(null);
      return;
    }

    window.speechSynthesis.cancel();
    setSpeakingMessageId(msgId);

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const naturalVoice = voices.find((v) =>
      v.lang.startsWith('en') &&
      (v.name.includes('Natural') || v.name.includes('Google US English') || v.name.includes('Samantha') || v.name.includes('Jenny') || v.name.includes('Victoria'))
    ) || voices.find((v) => v.lang.startsWith('en'));

    if (naturalVoice) utterance.voice = naturalVoice;
    utterance.rate = 0.96;
    utterance.pitch = 1.0;

    utterance.onend = () => setSpeakingMessageId(null);
    utterance.onerror = () => setSpeakingMessageId(null);

    window.speechSynthesis.speak(utterance);
  };

  // Inline lead form state
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadCaptured, setLeadCaptured] = useState(false);
  const [leadFormError, setLeadFormError] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    if (isOpen) {
      // Small timeout to allow container render before scrolling
      const timer = setTimeout(() => {
        scrollToBottom();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [messages, isOpen, isTyping]);

  const detectLeadIntent = (query: string): boolean => {
    const q = query.toLowerCase();
    const triggerWords = [
      'pricing',
      'price',
      'cost',
      'trial',
      'free trial',
      'hire',
      'sign up',
      'signup',
      'demo',
      'quote',
      'get started',
      'access',
    ];
    return triggerWords.some((w) => q.includes(w));
  };

  const findKnowledgeBaseAnswer = (query: string): { text: string; isLeadTrigger: boolean } => {
    const q = query.toLowerCase();

    // Check specific knowledge base items
    for (const item of KNOWLEDGE_BASE_ITEMS) {
      if (item.keywords.some((k) => q.includes(k))) {
        return {
          text: item.answer,
          isLeadTrigger: !!item.isLeadTrigger,
        };
      }
    }

    // Default intelligent human answers
    if (detectLeadIntent(query)) {
      return {
        text: `We'd love for you to try Sentineil AI! You can claim our 30-Day Free Trial right away with zero credit card required. It includes full access to both our voice workforce and security auditor. You can also give our live AI Receptionist a ring right now at ${COMPANY_INFO.phone}. Would you like me to reserve your free trial slot? Just drop your details in the quick form below!`,
        isLeadTrigger: true,
      };
    }

    return {
      text: `Sentineil AI gives your company autonomous digital employees that answer your phone lines 24/7 in under 650ms, plus 24/7 automated security auditing to prevent prompt leaks and keep your data safe. Would you like to start a 30-day free trial, or speak live with our AI Receptionist at ${COMPANY_INFO.phone}?`,
      isLeadTrigger: false,
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const response = findKnowledgeBaseAnswer(query);
      const shouldTriggerLead = response.isLeadTrigger || detectLeadIntent(query);

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        showLeadForm: shouldTriggerLead && !leadCaptured,
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 600);
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLeadFormError('');

    if (!leadName.trim()) {
      setLeadFormError('Please enter your name.');
      return;
    }
    if (!leadEmail.trim() || !leadEmail.includes('@')) {
      setLeadFormError('Please provide a valid work email.');
      return;
    }
    if (!leadPhone.trim() || leadPhone.length < 7) {
      setLeadFormError('Please provide a contact phone number.');
      return;
    }

    const leadData = {
      fullName: leadName.trim(),
      businessEmail: leadEmail.trim(),
      phoneNumber: leadPhone.trim(),
      capturedAt: new Date().toISOString(),
      source: 'On-Site Knowledge Base Chatbot Widget',
    };

    // Save lead to Firestore
    try {
      saveLeadToFirestore({
        fullName: leadData.fullName,
        businessEmail: leadData.businessEmail,
        phoneNumber: leadData.phoneNumber,
        companyName: 'Trial Lead via Chat Assistant',
        planPreference: 'starter',
        source: leadData.source,
        createdAt: leadData.capturedAt,
      }).catch((err) => console.warn('Firestore chatbot lead note:', err));
    } catch (e) {
      console.warn('Firestore chatbot error:', e);
    }

    // Save lead to local storage
    const existing = JSON.parse(localStorage.getItem('purple_angels_leads') || '[]');
    existing.unshift(leadData);
    localStorage.setItem('purple_angels_leads', JSON.stringify(existing));

    setLeadCaptured(true);

    // AI confirmation message
    const confirmationMsg: Message = {
      id: Date.now().toString(),
      sender: 'ai',
      text: `Thank you, ${leadName}! Your 30-day trial request has been submitted. A Purple Angels Tech deployment engineer is provisioning your account for ${leadEmail}. You can also call our AI Receptionist right now at ${COMPANY_INFO.phone} to fast-track your setup!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, confirmationMsg]);
  };

  return (
    <>
      {/* Mobile Backdrop Overlay when chat is open */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs sm:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Floating Launcher Button with Purple Angels Brand Logo (Bottom-Left) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="glow-btn fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40 group flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-800 via-indigo-700 to-purple-600 text-white shadow-2xl transition-all hover:scale-105 active:scale-95 border border-purple-400/50 cursor-pointer"
          aria-label="Open Sentineil AI Assistant"
          title="Purple Angels Assistant"
        >
          <PurpleAngelsLogo className="h-8 w-8" />
          <span className="sr-only">Open Chat</span>
        </button>
      )}

      {/* Responsive Chat Window (Bottom-Left) */}
      {isOpen && (
        <div
          className="fixed inset-x-3 bottom-3 sm:inset-auto sm:bottom-6 sm:left-6 z-50 flex h-[82vh] max-h-[580px] w-auto sm:w-[410px] flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-purple-500/35 bg-[#0e0520] shadow-[0_20px_60px_-10px_rgba(147,51,234,0.45)] backdrop-blur-2xl"
          role="dialog"
          aria-modal="true"
          aria-label="Sentineil AI Assistant"
        >
          {/* Header with Clean Non-wrapping Layout */}
          <div className="flex items-center justify-between border-b border-purple-900/50 bg-gradient-to-r from-purple-950 via-[#150930] to-purple-950 px-4 sm:px-5 py-3.5 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14082e] border border-purple-500/35 text-white shadow-md">
                <PurpleAngelsLogo className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-sm font-bold text-white truncate">
                  Purple Angels Assistant
                </div>
                <div className="text-[10px] text-purple-300/80 font-mono truncate">
                  Sentineil AI Core · 24/7 Active
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 ml-2">
              <a
                href={COMPANY_INFO.phoneTel}
                title={`Call AI Receptionist: ${COMPANY_INFO.phone}`}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-purple-800/70 hover:bg-purple-700 px-2.5 text-xs font-semibold text-white transition-colors border border-purple-600/40"
              >
                <Phone className="h-3.5 w-3.5 fill-current" />
                <span className="hidden sm:inline">Call AI</span>
              </a>

              <button
                onClick={() => setIsOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-purple-300 hover:bg-purple-900/50 hover:text-white transition-colors cursor-pointer"
                aria-label="Close Chat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Conversation Messages Area with comfortable padding */}
          <div
            ref={messagesContainerRef}
            className="flex-1 overflow-y-auto p-4 space-y-3.5 overscroll-contain"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md rounded-tr-sm'
                      : 'border border-purple-800/50 bg-[#16082e]/90 text-purple-100 shadow-sm rounded-tl-sm'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>

                  {/* Inline Lead Capture Form */}
                  {msg.showLeadForm && !leadCaptured && (
                    <div className="mt-3 rounded-xl border border-purple-600/40 bg-[#120524] p-3 text-left">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-white mb-2">
                        <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                        <span>Instant 30-Day Free Trial Claim</span>
                      </div>
                      <form onSubmit={handleLeadSubmit} className="space-y-2">
                        <input
                          type="text"
                          required
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          placeholder="Your Full Name"
                          className="w-full rounded-lg border border-purple-800/60 bg-purple-950/80 px-2.5 py-1.5 text-xs text-white placeholder-purple-400/40 focus:outline-none focus:border-purple-400"
                        />
                        <input
                          type="email"
                          required
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          placeholder="Business Email"
                          className="w-full rounded-lg border border-purple-800/60 bg-purple-950/80 px-2.5 py-1.5 text-xs text-white placeholder-purple-400/40 focus:outline-none focus:border-purple-400"
                        />
                        <input
                          type="tel"
                          required
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          placeholder="Phone Number"
                          className="w-full rounded-lg border border-purple-800/60 bg-purple-950/80 px-2.5 py-1.5 text-xs text-white placeholder-purple-400/40 focus:outline-none focus:border-purple-400"
                        />
                        {leadFormError && (
                          <div className="text-[10px] text-red-300">{leadFormError}</div>
                        )}
                        <button
                          type="submit"
                          className="w-full rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 py-2 text-xs font-bold text-white hover:opacity-95 shadow-md flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <span>Claim Free Trial</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </form>
                    </div>
                  )}
                </div>

                <div className="mt-1 flex items-center gap-2 px-1">
                  <span className="text-[10px] text-purple-400/60 font-mono">
                    {msg.timestamp}
                  </span>
                  {msg.sender === 'ai' && (
                    <button
                      type="button"
                      onClick={() => speakText(msg.text, msg.id)}
                      className="inline-flex items-center gap-1 text-[10px] text-purple-300/70 hover:text-purple-200 transition-colors cursor-pointer"
                      title={speakingMessageId === msg.id ? "Stop voice" : "Listen in natural human voice"}
                    >
                      {speakingMessageId === msg.id ? (
                        <>
                          <VolumeX className="h-3 w-3 text-purple-400 animate-pulse" />
                          <span className="text-purple-300">Speaking...</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3 w-3 text-purple-400/80" />
                          <span>Listen</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-1.5 rounded-xl bg-purple-950/40 px-3 py-2 text-xs text-purple-300 w-fit">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple-400" style={{ animationDelay: '0ms' }} />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple-400" style={{ animationDelay: '150ms' }} />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple-400" style={{ animationDelay: '300ms' }} />
                <span className="text-[11px] ml-1">Analyzing knowledge base...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick FAQ Suggestion Bubbles with smooth touch scrolling */}
          <div className="border-t border-purple-900/30 bg-purple-950/20 px-3 py-2 flex gap-1.5 overflow-x-auto text-[11px] no-scrollbar shrink-0 touch-pan-x">
            <button
              onClick={() => handleSendMessage('What is Sentineil AI?')}
              className="whitespace-nowrap shrink-0 rounded-lg border border-purple-800/40 bg-purple-950/60 px-2.5 py-1.5 text-purple-300 hover:border-purple-600 hover:text-white transition-colors cursor-pointer min-h-[32px]"
            >
              Sentineil AI Platform
            </button>
            <button
              onClick={() => handleSendMessage('Tell me about AI Receptionist')}
              className="whitespace-nowrap shrink-0 rounded-lg border border-purple-800/40 bg-purple-950/60 px-2.5 py-1.5 text-purple-300 hover:border-purple-600 hover:text-white transition-colors cursor-pointer min-h-[32px]"
            >
              AI Receptionist
            </button>
            <button
              onClick={() => handleSendMessage('Tell me about AI Chief of Staff')}
              className="whitespace-nowrap shrink-0 rounded-lg border border-purple-800/40 bg-purple-950/60 px-2.5 py-1.5 text-purple-300 hover:border-purple-600 hover:text-white transition-colors cursor-pointer min-h-[32px]"
            >
              AI Chief of Staff
            </button>
            <button
              onClick={() => handleSendMessage('Tell me about AI Concierge')}
              className="whitespace-nowrap shrink-0 rounded-lg border border-purple-800/40 bg-purple-950/60 px-2.5 py-1.5 text-purple-300 hover:border-purple-600 hover:text-white transition-colors cursor-pointer min-h-[32px]"
            >
              AI Concierge
            </button>
            <button
              onClick={() => handleSendMessage('Tell me about AI Brand Manager')}
              className="whitespace-nowrap shrink-0 rounded-lg border border-purple-800/40 bg-purple-950/60 px-2.5 py-1.5 text-purple-300 hover:border-purple-600 hover:text-white transition-colors cursor-pointer min-h-[32px]"
            >
              AI Brand Manager
            </button>
            <button
              onClick={() => handleSendMessage('Tell me about AI Insight Analyst')}
              className="whitespace-nowrap shrink-0 rounded-lg border border-purple-800/40 bg-purple-950/60 px-2.5 py-1.5 text-purple-300 hover:border-purple-600 hover:text-white transition-colors cursor-pointer min-h-[32px]"
            >
              AI Insight Analyst
            </button>
            <button
              onClick={() => handleSendMessage('Tell me about AI Sales Agent')}
              className="whitespace-nowrap shrink-0 rounded-lg border border-purple-800/40 bg-purple-950/60 px-2.5 py-1.5 text-purple-300 hover:border-purple-600 hover:text-white transition-colors cursor-pointer min-h-[32px]"
            >
              AI Sales Agent
            </button>
            <button
              onClick={() => handleSendMessage('Tell me about AI Success Manager')}
              className="whitespace-nowrap shrink-0 rounded-lg border border-purple-800/40 bg-purple-950/60 px-2.5 py-1.5 text-purple-300 hover:border-purple-600 hover:text-white transition-colors cursor-pointer min-h-[32px]"
            >
              AI Success Manager
            </button>
            <button
              onClick={() => handleSendMessage('How does the 30-day free trial work?')}
              className="whitespace-nowrap shrink-0 rounded-lg border border-purple-800/40 bg-purple-950/60 px-2.5 py-1.5 text-purple-300 hover:border-purple-600 hover:text-white transition-colors cursor-pointer min-h-[32px]"
            >
              30-Day Free Trial
            </button>
            <button
              onClick={() => handleSendMessage('Can I call the AI receptionist?')}
              className="whitespace-nowrap shrink-0 rounded-lg border border-purple-800/40 bg-purple-950/60 px-2.5 py-1.5 text-purple-300 hover:border-purple-600 hover:text-white transition-colors cursor-pointer min-h-[32px]"
            >
              Call Receptionist
            </button>
          </div>

          {/* Input Box Footer with iOS zoom prevention */}
          <div className="border-t border-purple-900/40 bg-[#0c041b] p-2.5 sm:p-3 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about Sentineil AI or trial..."
                className="flex-1 rounded-xl border border-purple-800/60 bg-[#150930] px-3.5 py-2.5 text-base sm:text-xs text-white placeholder-purple-400/40 focus:border-purple-400 focus:outline-none min-h-[44px]"
              />
              <button
                type="submit"
                className="flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-purple-600 text-white hover:bg-purple-500 transition-colors shrink-0 cursor-pointer disabled:opacity-50 min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px]"
                disabled={!inputText.trim()}
                aria-label="Send Message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
