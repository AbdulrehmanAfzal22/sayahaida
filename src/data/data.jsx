// =========================================================
// CLIENT LOGOS / SERVICES
// =========================================================

import { images, journeyVideos, productVideos, serviceVideos } from "../assets/images";

import cl1 from "../assets/cl1.png";
import cl2 from "../assets/cl2.png";
import cl3 from "../assets/cl3.png";
import cl4 from "../assets/cl4.png";

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "features", label: "Features" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export const faqCategories = ["Getting started", "About Khaldun", "Products", "Yesaya"];

export const sparklePositions = [
  { x: -22, y: -18, size: 4, delay: 0 },
  { x: 20, y: -22, size: 3, delay: 0.05 },
  { x: -26, y: 14, size: 3, delay: 0.1 },
  { x: 24, y: 18, size: 4, delay: 0.08 },
  { x: 0, y: -28, size: 3, delay: 0.15 },
  { x: -8, y: 26, size: 3, delay: 0.12 },
];

export const holdings = [
  {
    number: "01",
    category: "Software",
    title: "Khaldun Systems",
    meta: "artificial intelligence · decision verification",
    description:
      "Shows leaders what is really happening beneath a plan, pressure-tests the assumptions holding it up, and rehearses the decision before it costs anything.",
    founded: "2023",
    extra: "BASED — remote",
    accent: "var(--teal)",
    accentDeep: "var(--teal-deep)",
    sigil: (
      <svg viewBox="0 0 34 34" fill="none">
        <circle cx="9" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="25" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="17" cy="22" r="2.8" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="17" cy="9" r="1.6" fill="currentColor" />
        <path d="M11 11l4.5-1.5M23 11l-4.5-1.5M11 12l5 8M23 12l-5 8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "02",
    category: "Accountancy",
    title: "M.A. Chaudhari & Co.",
    meta: "chartered accountancy · Gujranwala, Pakistan",
    description:
      "Serving Pakistani businesses since 1986 — the only QCR-certified practice in Gujranwala, audits and filings held to the regulator's own standard.",
    founded: "1986",
    extra: "CERT — QCR",
    accent: "var(--teal)",
    accentDeep: "var(--teal-deep)",
    sigil: (
      <svg viewBox="0 0 34 34" fill="none">
        <rect x="8" y="6" width="18" height="22" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M12 12h10M12 16h10M12 20h6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        <circle cx="24" cy="24" r="4.5" stroke="currentColor" strokeWidth="1.2" fill="var(--card)" />
        <path d="M22.3 24l1.2 1.3 2.2-2.6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "03",
    category: "Finance",
    title: "Yesaya",
    meta: "fintech · Kingdom of Saudi Arabia",
    description:
      "Financial infrastructure built for the Saudi market — routine banking and payments moved onto software Saudi institutions can build on.",
    founded: "2024",
    extra: "BASED — Riyadh",
    accent: "var(--teal)",
    accentDeep: "var(--teal-deep)",
    sigil: (
      <svg viewBox="0 0 34 34" fill="none">
        <path d="M6 26h22" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <rect x="9" y="17" width="4" height="9" rx="0.6" stroke="currentColor" strokeWidth="1.2" />
        <rect x="15" y="12" width="4" height="14" rx="0.6" stroke="currentColor" strokeWidth="1.2" />
        <rect x="21" y="7" width="4" height="19" rx="0.6" stroke="currentColor" strokeWidth="1.2" />
        <path d="M9 9l6-4 5 3 6-4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
      </svg>
    ),
  },
];

export const journeyStages = [
  {
    number: "01",
    title: "Chartered Accountant",
    description:
      "A foundation in finance, audit and assurance — the discipline everything else is built on. Every decision that follows traces back to that rigor.",
    video: journeyVideos.a,
    category: "Finance",
  },
  {
    number: "02",
    title: "Governance & Business Advisor",
    description:
      "Working with organizations on controls, risk and the financial decisions that shape their direction. Governance isn't a checkbox — it's how trust gets built into a business.",
    video: journeyVideos.d,
    category: "Governance",
  },
  {
    number: "03",
    title: "AI Strategist",
    description:
      "Bringing AI into business, finance and leadership — not as a tool bolted on, but as a way of deciding. It changes what leaders can see before they decide.",
    video: journeyVideos.c,
    category: "Strategy",
  },
  {
    number: "04",
    title: "Intelligence Builder",
    description:
      "Designing AI-driven systems that put strategy into motion. Each one turns a business question into something that runs on its own.",
    tags: ["ORBITAL", "MAGNUS", "CORNELIUS"],
    video: journeyVideos.b,
    category: "AI Systems",
  },
  {
    number: "05",
    title: "Future-Focused Leader",
    description:
      "Connecting finance, technology, governance and executive decision-making into one point of view. It's the vantage point everything else was building toward.",
    current: true,
    video: journeyVideos.e,
    category: "Leadership",
  },
];


// =========================================================
// Services Videos
// =========================================================
import {
  Receipt,
  TrendingUp,
  ClipboardCheck,
  ShieldAlert,
  BrainCircuit,
  Target,
} from 'lucide-react';

export const services = [
  {
    video: serviceVideos.sv10,
    icon: Receipt,
    title: "Tax Advisory",
    desc: "Expert, up-to-date guidance on tax planning and compliance, helping you stay ahead of regulatory changes while minimizing liabilities and maximizing long-term savings.",
  },
  {
    video: serviceVideos.sv4,
    icon: TrendingUp,
    title: "Financial Advisory",
    desc: "Strategic financial guidance tailored to your business goals, covering growth planning, stability, and decision-making support at every stage of your journey.",
  },
  {
    video: serviceVideos.sv5,
    icon: ClipboardCheck,
    title: "Auditing",
    desc: "Thorough and reliable audit services designed to ensure transparency, strengthen internal controls, and give stakeholders confidence in your financial statements.",
  },
  {
    video: serviceVideos.sv2,
    icon: ShieldAlert,
    title: "Risk Management",
    desc: "Proactive identification and mitigation of risk across your financial operations, protecting your business from disruptions before they become costly problems.",
  },
  {
    video: serviceVideos.sv9,
    icon: BrainCircuit,
    title: "AI Governance",
    desc: "Responsible, practical frameworks for adopting AI at the leadership level, balancing innovation with accountability, security, and regulatory alignment.",
  },
  {
    video: serviceVideos.sv11,
    icon: Target,
    title: "Strategic Planning",
    desc: "Long-term, actionable roadmaps built around sustainable business growth, aligning leadership vision with measurable, achievable milestones.",
  },
];

// =========================================================
// Client logos
// =========================================================

export const programs = [
  {
    img: images.km16,
  },
  {
    img: images.km11,
  },
  {
    img: images.km17,
    
  },
  {
    img: images.km12,
    
  },
  {
    img: images.km13,
   
  },
  {
    img: images.km6,
  },
  {
    img: images.km7,
  },
  {
    img: images.km9,
  },
  {
    img: images.km3,
  },
];


// =========================================================
// TESTIMONIALS
// =========================================================

export const testimonials = [
  {
    name: "Yesaya",
    username: "yesaya_mena",
    role: "Co-Founding Partner",
    location: "MENA Region",
    quote:
      "Working together brought real clarity to how we approach AI adoption at the leadership level. The engagement felt tailored to our region's realities, not a generic playbook.",
    image: cl1,
    color: "#E8D9FF",
    rating: 5,
    tag: "STRATEGY",
  },
  {
    name: "M.A. Chaudhari",
    username: "ma_chaudhari",
    role: "Managing Partner",
    location: "Lahore, Pakistan",
    quote:
      "A rigorous, governance-first perspective that balanced ambition with practical execution. Every recommendation came with a clear rationale we could defend to our board.",
    image: cl2,
    color: "#D6EFFF",
    rating: 4,
    tag: "GOVERNANCE",
  },
  {
    name: "Wajda",
    username: "wajda_ksa",
    role: "Strategy Lead",
    location: "KSA",
    quote:
      "Helped us think about transformation strategically, not just technically. The roadmap they built is still guiding our decisions months later.",
    image: cl3,
    color: "#FFF3C4",
    rating: 5,
    tag: "TRANSFORMATION",
  },
  {
    name: "Khaldun",
    username: "khaldun_uae",
    role: "Operations Director",
    location: "UAE",
    quote:
      "Brought structure to a process that felt overwhelming, without slowing us down. Our teams adopted the new workflow faster than we expected.",
    image: cl4,
    color: "#D7F5E3",
    rating: 4,
    tag: "OPERATIONS",
  },
];

// =========================================================
// ACCREDITATION
// =========================================================

export const credentials = [
  {
    logo: images.oxf,
    name: "University of Oxford",
    program: "Executive Education – AI Foundations for Business Professionals",
    description:
      "Executive programme on AI strategy, digital transformation, and responsible AI adoption at leadership level.",
  },
  {
    logo: images.harv,
    name: "Harvard University",
    program: "Executive Education – CS50: Introduction to Computer Science",
    description:
      "Foundational programme in computational thinking, algorithms, and the technical literacy behind AI-driven leadership.",
  },
  {
    logo: images.lon,
    name: "London Business School",
    program: "Executive Education – AI for Business Leadership / Future Ready Company",
    description:
      "Programme on leading AI-enabled transformation, organizational readiness, and future-ready leadership capability.",
  },
  {
    logo: images.camb,
    name: "Cambridge Judge Business School",
    program: "Executive Education – Ethical AI & Responsible Automation",
    description:
      "Programme on responsible AI adoption, ethical risk frameworks, and governance for automated systems.",
  },
];

// =========================================================
// COAST / AI PRODUCTS
// =========================================================

export const products = [
  {
    id: "orbital",
    number: "01",
    name: "ORBITAL",
    type: "Diagnostic Intelligence",

    tagline:
      "Understand what is structurally happening — before you decide anything.",

    description:
      "ORBITAL maps the structural mechanics of a business. Not surface metrics — the underlying mechanisms that drive outcomes, create fragility, and determine what actually moves the needle. Every decision improvement begins with structural understanding. ORBITAL provides it.",

    video: productVideos.orbital,

    functions: [
      {
        title: "Mechanism Mapping",
        text:
          "Identifies what actually drives outcomes, not what appears to — distinguishing genuine levers from correlated noise.",
      },
      {
        title: "Fragility Detection",
        text:
          "Locates structural exposures and single points of failure before they surface as operational crises.",
      },
      {
        title: "Structural Prediction",
        text:
          "Models how current structural conditions lead to future states — not trend extrapolation, but causal reasoning.",
      },
    ],
  },

  {
    id: "magnus",
    number: "02",
    name: "MAGNUS",
    type: "Forensic Intelligence",

    tagline:
      "Detect the gap between what is claimed and what the data actually shows.",

    description:
      "MAGNUS applies forensic intelligence to financial, operational, and strategic data — from the perspective of an investor or due diligence analyst. It finds where narrative diverges from reality, where numbers contradict each other, and where risk is being obscured rather than managed.",

    video: productVideos.magnus,

    functions: [
      {
        title: "Narrative vs. Reality Analysis",
        text:
          "Compares stated business position against underlying data signals to surface divergence between story and substance.",
      },
      {
        title: "Financial Pattern Forensics",
        text:
          "Identifies anomalies, inconsistencies, and structural irregularities across financial statements and operational data.",
      },
      {
        title: "Risk Obscuration Detection",
        text:
          "Finds where risk is being systematically minimised, deferred, or hidden within normal-looking operational patterns.",
      },
    ],
  },

  {
    id: "simfore",
    number: "03",
    name: "SIMFORE",
    type: "Simulation Intelligence",

    tagline:
      "Model what happens before you commit to a decision.",

    description:
      "SIMFORE simulates the downstream consequences of decisions before they are made. It builds conditional scenario models — mapping how changes in strategy, inputs, or market conditions propagate through the business system — giving leadership the ability to test choices before committing to them.",

    video: productVideos.simfore,

    functions: [
      {
        title: "Scenario Construction",
        text:
          "Builds structured, internally consistent models of alternative futures — not optimistic projections, but honest simulations.",
      },
      {
        title: "Conditional Outcome Simulation",
        text:
          "Models what happens if key variables change — interest rates, demand, costs, regulation, competitive pressure.",
      },
      {
        title: "Decision Consequence Mapping",
        text:
          "Traces the second and third-order effects of specific choices before they are implemented.",
      },
    ],
  },
];


// =========================================================
// COMPETITOR
// =========================================================

export const oldWay = [
  "Generic frameworks applied without context.",
  "AI recommendations with no governance lens.",
  "Limited regional (MENA) experience.",
  "One-size-fits-all engagement models.",
  "Reports handed over, then silence.",
];

export const newWay = [
  "Strategy built around your specific risk and structure.",
  "Every AI decision filtered through governance and compliance.",
  "A decade of hands-on experience across KSA, UAE, USA & Pakistan.",
  "Engagements shaped around your actual goals.",
  "Ongoing partnership through implementation, not just advice.",
];


// =========================================================
// FAQ
// =========================================================

export const faq = [
  {
    category: "Getting started",
    question: "How do you deploy this without a full overhaul?",
    answer:
      "We start with one high-value decision, run a narrow pilot, and prove the result before expanding further.",
  },
  {
    category: "Getting started",
    question: "What are some good first use cases?",
    answer:
      "A heavy monthly management review, a KYC workflow, a suspected margin leak, or a compliance process needing traceability.",
  },
  {
    category: "Getting started",
    question: "How is ROI measured?",
    answer:
      "We track a baseline before deployment and compare it after, so the commercial value is visible, not assumed.",
  },
  {
    category: "Getting started",
    question: "What happens after the pilot works?",
    answer:
      "We add the integrations, permissions, and controls for production, then expand into adjacent decisions.",
  },
  {
    category: "About Khaldun",
    question: "What is Khaldun, in simple terms?",
    answer:
      "A governed AI platform that connects your enterprise data and turns it into decisions you can trust — with the reasoning shown.",
  },
  {
    category: "About Khaldun",
    question: "How is this different from just using ChatGPT?",
    answer:
      "It runs on your governed data and decision rules, with source attribution and audit trails — not just a prompt in, answer out.",
  },
  {
    category: "About Khaldun",
    question: "Who is Khaldun built for?",
    answer:
      "CEOs, CFOs, COOs, and risk leaders managing complex, high-cost decisions across finance, legal, labs, and education.",
  },
  {
    category: "About Khaldun",
    question: "Does Khaldun replace dashboards or reports?",
    answer:
      "No — dashboards show the numbers. Khaldun explains what's driving them and what to do about it.",
  },
  {
    category: "Products",
    question: "What live products can I actually try?",
    answer:
      "Medicine Intelligence, CLINOS, MindMatch, and SchoolTwin AI are live now. Cornelius, for tax, is coming soon.",
  },
  {
    category: "Products",
    question: "What does ORBITAL do?",
    answer:
      "Stress-tests your business system across thousands of scenarios to show where it breaks and which decisions actually move survival odds.",
  },
  {
    category: "Products",
    question: "How many scenarios does ORBITAL actually test?",
    answer:
      "Up to 10,000 variations per experiment, showing the full spread of likely outcomes — not one lucky guess.",
  },
  {
    category: "Products",
    question: "What has ORBITAL discovered in real simulations?",
    answer:
      "In one sector run, it found cash starvation — not falling revenue — was the real failure mechanism behind margin pressure.",
  },
  {
    category: "Products",
    question: "What does MAGNUS do?",
    answer:
      "Checks whether your narrative matches the evidence, surfacing anomalies and hidden risk the data doesn't openly show.",
  },
  {
    category: "Products",
    question: "What does SIMFORE do?",
    answer:
      "Models what happens if you change price, volume, supplier, or another key assumption — before you commit to the decision.",
  },
  {
    category: "Yesaya",
    question: "What is Yesaya Consultancy?",
    answer:
      "A consultancy offering finance, compliance, governance, and digital innovation advisory across sectors.",
  },
  {
    category: "Yesaya",
    question: "Who is behind Yesaya?",
    answer:
      "An alliance between a Pakistani chartered accountancy firm and Wajda, a Saudi ICT and infrastructure enterprise.",
  },
  {
    category: "Yesaya",
    question: "What services does Yesaya offer?",
    answer:
      "Audit, tax, and financial advisory on one side, ERP implementation and ICT infrastructure on the other.",
  },
  {
    category: "Yesaya",
    question: "Does Yesaya work with government clients?",
    answer:
      "Yes — alongside private businesses seeking strategic advisory, Yesaya also supports government entities on digital transformation.",
  },
];


export const metricsTabs = [
  {
    id: "branding",
    label: "✦ Personal Branding (The Slow Trust)",
    badge: "Phase 1: First 3–6 Months",
    badgeVariant: "default", // "default" | "orange"
    heading: "Becoming Known, Liked & Trusted",
    body:
      "Consistent posting on LinkedIn, Instagram, and Facebook showing up as the founder and expert. No direct selling or pitching—just pure authority building in AI Accounting.",
    statusLabel: "Focus: Organic Trust & Inbound Authority",
    statusVariant: "default", // "default" | "orange"
  },
  {
    id: "sales",
    label: "⚡ Sales Outreach (The Direct Ask)",
    badge: "Separate Channel",
    badgeVariant: "orange",
    heading: "Direct Pitching & Closing",
    body:
      "Cold calls, pitches, and direct outreach run strictly through a separate sales channel. Never mixed into Khadija's personal brand profile to preserve authority and trust.",
    statusLabel: "Focus: Conversions & Deal Closure",
    statusVariant: "orange",
  },
];


// =========================================================
// PRICING
// =========================================================

import React from "react";
import {
  FaRegLightbulb,
  FaCrown,
  FaBuilding,
} from "react-icons/fa";

export const plans = [
  {
    name: "Advisory Essentials",
    price: "$1,500",
    period: "/ engagement",
    description:
      "For teams starting their AI and governance journey.",
    icon: <FaRegLightbulb />,
    features: [
      "Initial AI readiness assessment",
      "1 strategy workshop session",
      "Governance risk overview",
      "Email support (2 weeks)",
    ],
    featured: false,
    badge: "Great Start",
    cta: "Get Started",
  },

  {
    name: "Transformation Partner",
    price: "$4,800",
    period: "/ engagement",
    description:
      "For organizations driving full-scale AI transformation.",
    icon: <FaCrown />,
    features: [
      "Full AI & digital transformation roadmap",
      "4 strategy workshop sessions",
      "Board-level governance framework",
      "Risk & compliance deep-dive",
      "Priority support (8 weeks)",
    ],
    featured: true,
    badge: "Most Popular",
    cta: "Book a Consultation",
  },

  {
    name: "Enterprise Retainer",
    price: "Custom",
    period: "/ month",
    description:
      "Ongoing advisory for large-scale, multi-market operations.",
    icon: <FaBuilding />,
    features: [
      "Dedicated advisory partnership",
      "Unlimited strategy sessions",
      "Custom AI governance systems",
      "Cross-market (MENA) support",
      "Direct line to leadership",
    ],
    featured: false,
    badge: "Best for Scale",
    cta: "Contact Us",
  },
];


// =========================================================
// SOFTWARE / SERVICES
// =========================================================

export const servicesRow1 = [
  "Corporate Finance",
  "Tax Accounting",
  "Project Planning",
  "Auditing",
  "Corporate Law",
  "Corporate Tax",
  "AI Literacy",
  "Risk Management",
];

export const servicesRow2 = [
  "Digital Transformation",
  "Tax Advisory",
  "Educational Technology",
  "EdTech",
  "Digital Literacy",
  "Curriculum Development",
  "Schools",
  "IFRS9",
  "Machine Learning",
];



