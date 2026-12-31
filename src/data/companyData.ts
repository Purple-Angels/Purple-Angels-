export const COMPANY_INFO = {
  name: "Purple Angels Tech",
  legalName: "Purple Angels Tech Inc.",
  phone: "+1-307-263-6162",
  phoneRaw: "+13072636162",
  phoneTel: "tel:+13072636162",
  flagship: "Sentineil AI",
  flagshipTagline: "Unified Platform for 8 Autonomous AI Agents: Receptionist, Chief of Staff, Concierge, Security Auditor, Brand Manager, Insight Analyst, Sales Agent & Success Manager",
  email: "contact@purpleangelstech.com",
  freeTrialDays: 30,
  location: "30 N Gould St, Ste R, Sheridan, WY 82801",
  availability: "24/7/365 Autonomous Operation",
};

export interface SentineilProduct {
  id: 'receptionist' | 'chief-of-staff' | 'concierge' | 'security-auditor' | 'brand-manager' | 'insight-analyst' | 'sales-agent' | 'success-manager';
  name: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  metrics: string;
  badge: string;
}

export const SENTINEIL_PRODUCTS: SentineilProduct[] = [
  {
    id: 'receptionist',
    name: 'AI Receptionist',
    category: 'Front-Desk Voice & Call Automation',
    tagline: 'Autonomous 24/7 Inbound & Outbound Phone Operator',
    description: 'Human-like conversational voice agent that answers inbound telephone calls in sub-650ms, qualifies buyer intent, books calendar slots, and syncs leads directly to your CRM with zero hold times.',
    highlights: [
      'Sub-650ms ultra-low latency full duplex voice',
      '24/7 inbound dispatch, scheduling & call screening',
      'Instant CRM sync (Salesforce, HubSpot, GoHighLevel, Slack)',
      'Direct dial live right now at +1-307-263-6162'
    ],
    metrics: '<650ms Response · 100% Call Coverage',
    badge: 'Front-Desk Core'
  },
  {
    id: 'chief-of-staff',
    name: 'AI Chief of Staff',
    category: 'Executive Operations & Coordination',
    tagline: 'Autonomous Executive Operational Co-Pilot',
    description: 'Autonomous operational command for founders, executives, and leadership teams. Orchestrates daily briefings, synchronizes multi-department priorities, synthesizes complex meetings into action items, and follows up proactively so zero commitments fall through the cracks.',
    highlights: [
      'Automated executive briefings & morning priority digest',
      'Cross-team task orchestration & blocker resolution',
      'Real-time meeting synthesis & automatic action item tracking',
      'Continuous ERP, database & Slack workflow routing'
    ],
    metrics: '14+ Hours Saved/Week per Executive',
    badge: 'Executive Suite'
  },
  {
    id: 'concierge',
    name: 'AI Concierge',
    category: 'VIP Experience & Client Hospitality',
    tagline: 'White-Glove VIP Guest Engagement & Resolution',
    description: 'Elevated client and guest experience agent for luxury hospitality, healthcare, premium real estate, and high-touch enterprise accounts. Delivers personalized multi-lingual support, bespoke reservations, and instant resolution across voice, SMS, and web.',
    highlights: [
      'Omnichannel VIP guest profiling & personalized assistance',
      'Instant reservation booking & custom itinerary management',
      'Multi-lingual natural conversational warmth',
      '24/7 white-glove inquiry resolution across voice, SMS & web'
    ],
    metrics: '99.4% CSAT · Instant VIP Resolution',
    badge: 'Client Hospitality'
  },
  {
    id: 'security-auditor',
    name: 'AI Security Auditor',
    category: 'Cyber Defense & Compliance Matrix',
    tagline: 'Continuous Real-Time AI Governance & Threat Defense',
    description: 'The foundational security engine safeguarding all Sentineil agents. Continuously monitors conversational pipelines, neutralizes prompt injection jailbreaks, prevents sensitive PII leaks, and maintains continuous SOC 2 and HIPAA compliance.',
    highlights: [
      'Real-time prompt-injection & jailbreak neutralization',
      'Continuous SOC 2 Type II, HIPAA & GDPR auditing',
      'Zero-latency automated PII & credential redaction',
      'Continuous autonomous red-teaming & hallucination audit'
    ],
    metrics: 'Zero Jailbreak Escapes · 100% SOC 2 / HIPAA',
    badge: 'Cyber Defense'
  },
  {
    id: 'brand-manager',
    name: 'AI Brand Manager',
    category: 'Brand Equity & Voice Orchestration',
    tagline: 'Autonomous Multi-Channel Brand Voice, Messaging & Social Guard',
    description: 'Autonomous custodian of enterprise brand equity. Monitors digital sentiment 24/7, generates on-brand communications across all marketing channels, orchestrates coordinated releases, and mitigates PR incidents before escalation.',
    highlights: [
      '24/7 real-time global sentiment & social telemetry',
      'Strict brand tone-of-voice alignment across all channels',
      'Autonomous press release drafting & executive ghostwriting',
      'Instant PR incident detection & rapid mitigation plays'
    ],
    metrics: '99.8% Brand Consistency · 12x Campaign Velocity',
    badge: 'Brand & Growth'
  },
  {
    id: 'insight-analyst',
    name: 'AI Insight Analyst',
    category: 'Predictive Business Intelligence',
    tagline: 'Autonomous Real-Time Data Mining & Predictive Modeling',
    description: 'Direct neural link to enterprise data lakes. Synthesizes cross-platform telemetry, uncovers customer churn trends, forecasts ARR pipelines, and converts raw database telemetry into actionable executive decision memos in plain English.',
    highlights: [
      'Autonomous multi-database querying (SQL, Snowflake, BigQuery)',
      'Predictive revenue forecasting & churn hazard models',
      'Automated executive anomaly alerts & root-cause audits',
      'Natural language business intelligence without SQL bottlenecks'
    ],
    metrics: '10x Faster Decision Cycles · Real-Time Forecasts',
    badge: 'Predictive BI'
  },
  {
    id: 'sales-agent',
    name: 'AI Sales Agent',
    category: 'Autonomous Revenue & Deal Execution',
    tagline: 'Autonomous Inbound Lead Qualification & Deal Closing',
    description: 'High-performance 24/7 revenue driver. Evaluates buyer intent within seconds of inquiry, conducts personalized discovery conversations, schedules high-value demos, advances CRM pipeline stages, and accelerates deal velocity.',
    highlights: [
      'Sub-60s inbound lead engagement & BANT intent qualification',
      'Dynamic hyper-personalized sales collateral generation',
      'Autonomous calendar dispatch & proposal follow-through',
      'Bi-directional CRM pipe synchronization & win-rate telemetry'
    ],
    metrics: '3.8x Lead-to-Meeting Rate · 24/7 Deal Acceleration',
    badge: 'Revenue Driver'
  },
  {
    id: 'success-manager',
    name: 'AI Success Manager',
    category: 'Retention & Account Expansion',
    tagline: 'Autonomous Client Health Monitoring & Zero-Churn Retention',
    description: 'Proactive account custodian dedicated to zero-churn customer lifecycles. Detects adoption friction points in telemetry, initiates proactive milestone check-ins, automates renewal workflows, and surfaces strategic upsell opportunities.',
    highlights: [
      'Predictive account health scores & early friction alarms',
      'Automated milestone onboarding & feature adoption prompts',
      'Seamless contract renewal routing & executive touchpoints',
      'Expansion opportunity discovery & NPS sentiment tracking'
    ],
    metrics: '-42% Churn Reduction · 128% Net Revenue Retention',
    badge: 'Account Success'
  }
];

export const KNOWLEDGE_BASE_ITEMS = [
  {
    keywords: ["who", "company", "about", "purple angels", "what is purple angels", "what do you do"],
    answer: "Hi! Purple Angels Tech is a Wyoming-based technology team. We built Sentineil AI as our flagship platform, powering eight autonomous digital agents—AI Receptionist, AI Chief of Staff, AI Concierge, AI Security Auditor, AI Brand Manager, AI Insight Analyst, AI Sales Agent, and AI Success Manager—for 24/7 enterprise operations.",
  },
  {
    keywords: ["sentineil", "flagship", "what is sentineil", "features", "capabilities", "platform", "products", "services"],
    answer: "Sentineil AI is our flagship autonomous enterprise AI platform! It includes eight specialized agents: AI Receptionist, AI Chief of Staff, AI Concierge, AI Security Auditor, AI Brand Manager, AI Insight Analyst, AI Sales Agent, and AI Success Manager — creating a fully synchronized 24/7 digital workforce.",
  },
  {
    keywords: ["brand manager", "brand", "social", "reputation", "marketing", "pr", "sentiment"],
    answer: "Our AI Brand Manager acts as an autonomous guardian of your brand equity. It monitors real-time global sentiment 24/7, enforces cross-channel tone-of-voice compliance, automates executive communications and press releases, and neutralizes PR crises before they escalate.",
  },
  {
    keywords: ["insight analyst", "analyst", "data", "analytics", "bi", "forecasting", "predictive"],
    answer: "Our AI Insight Analyst connects directly to your SQL, Snowflake, and BigQuery databases. It delivers autonomous real-time revenue forecasts, spots hidden churn hazard patterns, and provides plain-English executive memos without SQL bottlenecks.",
  },
  {
    keywords: ["sales agent", "sales", "deals", "pipeline", "lead qualification", "bant", "demo"],
    answer: "Our AI Sales Agent is a 24/7 autonomous deal driver. It qualifies inbound leads in under 60 seconds using BANT methodology, generates dynamic customized sales collateral, schedules high-value demo calls, and accelerates CRM pipeline velocity.",
  },
  {
    keywords: ["success manager", "customer success", "retention", "churn", "nrr", "onboarding"],
    answer: "Our AI Success Manager is dedicated to zero-churn customer lifecycles. It continuously tracks client health telemetry, detects early friction points, automates milestone check-ins, and manages smooth contract renewals and expansion upsells.",
  },
  {
    keywords: ["receptionist", "phone", "voice", "call handling", "calls", "answer calls"],
    answer: "Our AI Receptionist is an autonomous 24/7 phone operator that answers inbound customer calls in under 650ms. It answers inquiries, qualifies leads, schedules appointments on your calendar, and updates your CRM instantly with zero hold times. You can test it live right now by calling +1-307-263-6162!",
  },
  {
    keywords: ["chief of staff", "executive", "operations", "briefing", "meetings", "management"],
    answer: "Our AI Chief of Staff acts as an autonomous executive co-pilot. It manages daily leadership briefings, synchronizes multi-department priorities, turns meeting audio into structured action items, and proactively tracks deliverables across your teams.",
  },
  {
    keywords: ["concierge", "vip", "guest", "hospitality", "white glove", "customer experience"],
    answer: "Our AI Concierge provides white-glove, VIP guest and client engagement across voice, SMS, and web chat. It handles personalized recommendations, luxury bookings, multi-lingual inquiries, and instant resolution with 99.4% satisfaction.",
  },
  {
    keywords: ["security", "auditor", "threat", "prompt injection", "compliance", "soc2", "safe", "audit"],
    answer: "Our AI Security Auditor actively monitors every conversational turn in real time. It stops prompt injection attacks, prevents sensitive customer data leaks, and keeps your operations SOC 2 Type II and HIPAA compliant.",
  },
  {
    keywords: ["trial", "free trial", "30 days", "14 days", "sign up", "signup", "cost to start", "credit card"],
    isLeadTrigger: true,
    answer: "We'd love for you to test drive it! We offer a full 30-day free trial across Sentineil AI with zero credit card required. You can claim it below, or call our live receptionist right now at +1-307-263-6162 and we'll get you set up in minutes.",
  },
  {
    keywords: ["price", "pricing", "cost", "how much", "rate", "hire", "quote", "plans"],
    isLeadTrigger: true,
    answer: "Our platform typically cuts front-desk and administrative staffing costs by up to 75%. You can test everything free for 30 days, or give us a call at +1-307-263-6162 to get a transparent quote tailored to your business.",
  },
  {
    keywords: ["phone", "call", "receptionist", "speak", "number", "voice", "demo"],
    answer: "You can hear our voice receptionist live right now! Just dial +1-307-263-6162 from your phone. You'll hear how fast and natural the conversation is, with under 650ms response time.",
  },
  {
    keywords: ["faq", "frequently asked questions", "questions", "answers"],
    answer: "You can find comprehensive answers in our FAQ section right on this page! It covers our 30-day free trial, <650ms voice latency, our AI products, <48h onboarding, and data security. Or ask me anything right here!",
  },
  {
    keywords: ["game", "games", "gaming", "voxel", "sandbox", "entertainment"],
    answer: "Alongside Sentineil AI, our engineering lab builds procedural interactive 3D voxel worlds and AI narrative simulations in our incubator.",
  },
  {
    keywords: ["address", "location", "headquarters", "office"],
    answer: "Our address is 30 N Gould St, Ste R, Sheridan, WY 82801. You can also reach our 24/7 AI Receptionist anytime at +1-307-263-6162.",
  },
  {
    keywords: ["integration", "crm", "zapier", "salesforce", "hubspot", "connect"],
    answer: "We connect seamlessly with Salesforce, HubSpot, GoHighLevel, Slack, Google Workspace, and your custom webhooks in less than 48 hours.",
  },
];

export const AUDIO_SAMPLE_DIALOGS = [
  {
    role: "Caller",
    text: "Hey there! Can Sentineil handle all our customer calls, and also keep our client data secure?",
  },
  {
    role: "AI Receptionist",
    text: "Hi! Yes, absolutely. Sentineil answers your calls 24/7 with zero hold times, and our security engine keeps every conversation completely private and compliant.",
  },
  {
    role: "Caller",
    text: "That sounds great. Does your 30-day free trial include the full platform?",
  },
  {
    role: "AI Receptionist",
    text: "It sure does! You get full 30-day access to the voice receptionist and security tools with zero credit card required. I can get you set up in just two minutes.",
  },
  {
    role: "Caller",
    text: "Awesome. How quickly can we connect our existing phone numbers?",
  },
  {
    role: "AI Receptionist",
    text: "Most teams are up and running within 48 hours. We handle all the setup and integrations for you seamlessly.",
  },
];

export const CASE_STUDIES = [
  {
    company: "Apex Global Logistics",
    metric: "+148% First-Contact Resolution",
    timeframe: "Deployed across 12 dispatch centers in 3 weeks",
    description: "Replaced after-hours voicemail queues with autonomous voice agents, eliminating missed load confirmations and saving 1,400 staff hours per month.",
  },
  {
    company: "Sovereign Health Network",
    metric: "100% HIPAA & SOC 2 Compliance",
    timeframe: "Audited 84,000 monthly patient consultations",
    description: "Sentineil AI Security Auditor intercepted prompt jailbreak attempts and prevented PII data leaks with zero false positives.",
  },
  {
    company: "Nexus Mobility & Fleet",
    metric: "$420,000 Annual OpEx Savings",
    timeframe: "Sub-650ms inbound customer dispatch",
    description: "Scaled customer call capacity by 5.2x during peak seasonal surges without adding seasonal call center headcount.",
  },
];
