export interface EstimatorStartPoint {
  id: string;
  label: string;
  description: string;
  inrBase: number;
  usdBase: number;
  days: number;
}

export interface EstimatorModule {
  id: string;
  label: string;
  detail: string;
  inrAdd: number;
  usdAdd: number;
  daysAdd: number;
}

export interface EstimatorSpeed {
  id: string;
  label: string;
  note: string;
  multiplier: number;
  dayFactor: number;
}

export const START_POINTS: EstimatorStartPoint[] = [
  {
    id: 'vibe-repo',
    label: 'Existing Vibe-Coded Site',
    description: 'Lovable, Bolt, v0, or Cursor build that needs a visual overhaul',
    inrBase: 14000,
    usdBase: 350,
    days: 3,
  },
  {
    id: 'audit-coaching',
    label: 'Design Audit + Coaching',
    description: 'Learn how to fix it yourself with a teardown & prompt playbook',
    inrBase: 3999,
    usdBase: 79,
    days: 1,
  },
  {
    id: 'zero-to-one',
    label: 'Scratch Custom Build',
    description: 'New flagship agency, SaaS, or startup site engineered from zero',
    inrBase: 28000,
    usdBase: 750,
    days: 6,
  },
];

export const UPGRADE_MODULES: EstimatorModule[] = [
  {
    id: 'design-tokens',
    label: 'Custom Design System & Tokens',
    detail: 'Typography pairing, color hierarchy, and reusable component rules',
    inrAdd: 4500,
    usdAdd: 120,
    daysAdd: 1,
  },
  {
    id: 'before-after-demo',
    label: 'Interactive Product Demo / Hero',
    detail: 'Replace static screenshots with an interactive live widget',
    inrAdd: 6000,
    usdAdd: 180,
    daysAdd: 2,
  },
  {
    id: 'motion-polish',
    label: 'Framer Motion & Micro-Interactions',
    detail: 'Intentional transitions, scroll reveals, and tactile feedback',
    inrAdd: 4000,
    usdAdd: 110,
    daysAdd: 1,
  },
  {
    id: 'copy-positioning',
    label: 'Anti-Slop Copy & Positioning Rewrite',
    detail: 'Remove generic AI buzzwords and write high-converting headlines',
    inrAdd: 3500,
    usdAdd: 95,
    daysAdd: 1,
  },
  {
    id: 'playbook-session',
    label: '1-on-1 Live Craft Walkthrough',
    detail: '60-minute session teaching your team how to maintain the aesthetic',
    inrAdd: 3000,
    usdAdd: 75,
    daysAdd: 1,
  },
];

export const DELIVERY_SPEEDS: EstimatorSpeed[] = [
  {
    id: 'standard',
    label: 'Standard Sprint',
    note: 'Balanced build, review cycles, and QA',
    multiplier: 1,
    dayFactor: 1,
  },
  {
    id: 'express',
    label: '48-72h Express Launch',
    note: 'Priority sprint queue for urgent launches',
    multiplier: 1.35,
    dayFactor: 0.65,
  },
];
