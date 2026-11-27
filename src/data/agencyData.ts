export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tag: string;
  summary: string;
  deliverables: string[];
}

export interface CraftLesson {
  id: string;
  step: string;
  problem: string;
  fixTitle: string;
  explanation: string;
  ruleOfThumb: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: 'Design Craft' | 'AI Systems' | 'Spatial & 3D';
  year: string;
  tagline: string;
  craftFocus: string;
  outcome: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
}

export interface PricingTier {
  id: string;
  name: string;
  badge: string;
  description: string;
  inrPrice: number;
  usdPrice: number;
  cadence: string;
  turnaround: string;
  highlighted?: boolean;
  features: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const AGENCY_CONTACT = {
  brand: 'shunya.exe',
  founder: 'Sabhyam Trivedy',
  email: 'sabhyamtrivedy@gmail.com',
  github: 'https://github.com/sabhyamtrivedycoder',
  linkedin: 'https://www.linkedin.com/in/sabhyamtrivedy',
  portfolio: 'https://sabhyamtrivedycoder.github.io/portfolio/',
  location: 'India & Worldwide Remote',
};

export const PROOF_METRICS = [
  { label: 'Shipped Systems', value: '50+ Repos' },
  { label: 'Makeover Sprint', value: '48-72 Hours' },
  { label: 'Markets Served', value: 'India & Global' },
  { label: 'Template Reuse', value: '0% Slop' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'makeover',
    index: '01',
    title: 'Vibe-to-Craft Makeover',
    tag: 'DONE FOR YOU',
    summary:
      'Hand us your Lovable, Bolt, v0, or Cursor codebase. We strip out generic AI styling, rebuild visual hierarchy, and ship a custom-looking product.',
    deliverables: [
      'Complete typography, color & spacing overhaul',
      'Hero rewrite & conversion-focused layout',
      'Mobile breakpoints & micro-interaction polish',
    ],
  },
  {
    id: 'learn-teardown',
    index: '02',
    title: 'Live Design Teardown & Coaching',
    tag: 'LEARN HOW',
    summary:
      'Want to fix it yourself and master the eye for design? We audit your live site line-by-line and teach you exact prompts, rules, and tokens.',
    deliverables: [
      'Recorded video + annotated Figma/code teardown',
      'Custom AI design-system prompt ruleset',
      '1-on-1 live pairing session on your repo',
    ],
  },
  {
    id: 'design-system',
    index: '03',
    title: 'Custom Design Systems for AI Builders',
    tag: 'SCALABLE UI',
    summary:
      'Stop fighting inconsistent components every time you prompt a new page. We architect a reusable token and component library your AI tools obey.',
    deliverables: [
      'Strict Tailwind/CSS token architecture',
      'Accessible UI primitives & page templates',
      'Agent instruction rules (.cursorrules / prompts)',
    ],
  },
  {
    id: 'interactive-flagship',
    index: '04',
    title: 'Flagship Interactive & 3D Experiences',
    tag: 'HIGH IMPACT',
    summary:
      'Need your product to stand out on Product Hunt, investor demos, or enterprise launches? We engineer interactive demos, shaders, and motion craft.',
    deliverables: [
      'Interactive product playgrounds & sandboxes',
      'Framer Motion / Three.js GPU-smooth animations',
      'Zero-jank performance & SEO metadata',
    ],
  },
];

export const CRAFT_LESSONS: CraftLesson[] = [
  {
    id: 'typography',
    step: 'LESSON 01',
    problem: 'Generic Inter everywhere with flat sizing and weak contrast.',
    fixTitle: 'Pair Display Authority with Technical Monospace',
    explanation:
      'Vibe-coded sites usually render every heading and paragraph in one default weight. Intentional pairing, tight tracking on headlines, and tabular numerals immediately signal human craft.',
    ruleOfThumb: 'Max 2 font families + 1px structural borders > drop-shadow boxes.',
  },
  {
    id: 'gradients',
    step: 'LESSON 02',
    problem: 'Default purple-blue neon blobs and glowing gradient cards.',
    fixTitle: 'Kill Unmotivated Gradients; Use Surface Elevation',
    explanation:
      'AI generators default to dark purple blurs because they mask weak layout structure. Strong dark interfaces rely on disciplined contrast steps (#09090B -> #111114 -> #27272A) and one sharp signal accent.',
    ruleOfThumb: 'If the layout looks broken without glow effects, fix the grid first.',
  },
  {
    id: 'density',
    step: 'LESSON 03',
    problem: 'Three identical SaaS feature cards with generic icon badges.',
    fixTitle: 'Show the Product Working, Not Abstract Promises',
    explanation:
      'Visitors decide in 4 seconds whether a tool is real. Replace filler 3-column blurbs with an interactive preview, live comparison, or real telemetry from your actual product.',
    ruleOfThumb: 'Every section should either prove capability or move the user to act.',
  },
  {
    id: 'copy',
    step: 'LESSON 04',
    problem: '"Revolutionize your workflow with next-gen AI synergy" copy.',
    fixTitle: 'Write Sharp, Concrete Builder Language',
    explanation:
      'Nothing screams AI-generated faster than buzzword soup. Replace vague adjectives with exact turnaround times, specific tool names, real numbers, and plain human English.',
    ruleOfThumb: 'Delete "unleash", "elevate", "seamless", and "next-gen" on sight.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'holoverse',
    title: 'HoloVerse AI',
    category: 'Spatial & 3D',
    year: '2026',
    tagline: 'Spatial 3D procedural world generator and markerless motion-capture studio.',
    craftFocus: 'Custom WebGL viewport framing, dark studio telemetry HUD, zero-clutter controls.',
    outcome: 'Live interactive 3D platform running smoothly inside standard browsers.',
    stack: ['Three.js', 'WebGL', 'Custom Shaders', 'Markerless MoCap'],
    liveUrl: 'https://sabhyamtrivedycoder.github.io/holoverse-ai/',
    repoUrl: 'https://github.com/sabhyamtrivedycoder/holoverse-ai',
  },
  {
    id: 'spark2ship',
    title: 'Spark2Ship',
    category: 'Design Craft',
    year: '2026',
    tagline: 'High-velocity software incubation engine shipping full-stack web apps in 24hr sprints.',
    craftFocus: 'Opinionated design tokens and clean modular templates that avoid repetitive AI boilerplate.',
    outcome: 'Powers rapid multi-client prototyping and production launches.',
    stack: ['TypeScript', 'React', 'FastAPI', 'CI/CD'],
    liveUrl: 'https://github.com/sabhyamtrivedycoder',
    repoUrl: 'https://github.com/sabhyamtrivedycoder',
  },
  {
    id: 'sabhyamai',
    title: 'Sabhyam AI Hub',
    category: 'AI Systems',
    year: '2026',
    tagline: 'Autonomous digital twin presence and multi-agent coordination interface.',
    craftFocus: 'Zero-shift sprite atlas alignment (0.00px drift) and responsive agent control surface.',
    outcome: 'Live multi-engine bridge across Claude Code, Google Antigravity, and Codex.',
    stack: ['Real-Time Avatar', 'WebP Atlases', 'Cross-Agent Bridge'],
    liveUrl: 'https://sabhyamtrivedycoder.github.io/sabhyam-ai-agent/',
    repoUrl: 'https://github.com/sabhyamtrivedycoder/sabhyam-ai-agent',
  },
  {
    id: 'vision-labs',
    title: 'Optical DSP & Vision Labs',
    category: 'Spatial & 3D',
    year: '2026',
    tagline: 'Contactless webcam pulse monitor, air-canvas, and gesture interfaces.',
    craftFocus: 'Turning raw computer-vision pipelines into legible, high-contrast interactive web demos.',
    outcome: 'Real-time optical tracking demos packaged for instant browser exploration.',
    stack: ['MediaPipe', 'OpenCV', 'TypeScript', 'Canvas API'],
    liveUrl: 'https://sabhyamtrivedycoder.github.io/portfolio/vision.html',
    repoUrl: 'https://github.com/sabhyamtrivedycoder/portfolio',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'audit-playbook',
    name: 'Vibe Audit & Learn Session',
    badge: 'STARTER PLAN',
    description: 'For builders who want to understand why their site looks AI-generated and fix it with guidance.',
    inrPrice: 3999,
    usdPrice: 79,
    cadence: 'one-time',
    turnaround: '24h delivery',
    features: [
      'Full 20-minute video teardown of your live site',
      'Annotated typography, spacing & copy fixes',
      'Custom AI agent prompt rules tailored to your stack',
      '45-min live 1-on-1 Q&A + pairing call',
    ],
  },
  {
    id: 'craft-makeover',
    name: 'Vibe-to-Craft Makeover',
    badge: 'MOST POPULAR',
    description: 'Hand us your Lovable, Bolt, v0, or Cursor site. We redesign and refactor it into a sharp flagship site.',
    inrPrice: 7999,
    usdPrice: 149,
    cadence: 'per project',
    turnaround: '48-72h sprint',
    highlighted: true,
    features: [
      'Complete visual & layout refactor in clean React/Next.js',
      'Custom design system tokens & responsive mobile polish',
      'Hero copy & interactive product proof section',
      'Smooth motion polish + clean GitHub PR handover',
    ],
  },
  {
    id: 'studio-build',
    name: 'Zero-to-Launch Custom Studio',
    badge: 'FULL PRODUCT',
    description: 'End-to-end architecture, brand UI, interactive 3D polish, and deployment for startups launching globally.',
    inrPrice: 14999,
    usdPrice: 299,
    cadence: 'per sprint',
    turnaround: '7-10 days',
    features: [
      'Custom multi-section web app or SaaS landing + API integration',
      'Interactive 3D WebGL centerpiece & motion polish',
      'Razorpay (India) + Stripe (Global) ready checkout flows',
      'CI/CD deployment + 14 days post-launch support',
    ],
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'Can you upgrade a site I already built in Lovable, Bolt, v0, or Cursor?',
    answer:
      'Yes. That is our core specialty. Share your live URL or GitHub repo, and we strip out repetitive AI template patterns, unify your CSS/Tailwind tokens, fix broken mobile spacing, and push clean, readable commits back to your codebase.',
  },
  {
    question: 'How does the "Learn How" coaching work if I want to build it myself?',
    answer:
      'With the Vibe Audit & Learn Session, we dissect your exact site on video, show you side-by-side why specific layouts feel generic, and give you a custom set of design tokens and prompting rules you can drop straight into Cursor, Antigravity, or Claude Code.',
  },
  {
    question: 'How do payments work for India vs International clients?',
    answer:
      'Indian founders and agencies can pay via UPI, bank transfer, or Razorpay in INR. Global clients can pay in USD via international card/invoice/wire. Use the INR/USD toggle in the top bar anytime.',
  },
  {
    question: 'Who owns the code and design after delivery?',
    answer:
      'You own 100% of the repository, design tokens, and deployed assets. Everything is pushed cleanly to your GitHub with zero vendor lock-in.',
  },
];
