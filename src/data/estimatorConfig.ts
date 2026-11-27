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
    inrBase: 6499,
    usdBase: 119,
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
    inrBase: 11999,
    usdBase: 239,
    days: 6,
  },
];

export const UPGRADE_MODULES: EstimatorModule[] = [
  {
    id: 'design-tokens',
    label: 'Custom Design System & Tokens',
    detail: 'Typography pairing, color hierarchy, and reusable component rules',
    inrAdd: 1500,
    usdAdd: 30,
    daysAdd: 1,
  },
  {
    id: 'before-after-demo',
    label: 'Interactive 3D / Product Demo',
    detail: 'Replace static screenshots with an interactive live widget or WebGL view',
    inrAdd: 2500,
    usdAdd: 50,
    daysAdd: 2,
  },
  {
    id: 'motion-polish',
    label: 'Motion & Micro-Interactions',
    detail: 'Intentional transitions, scroll reveals, and tactile feedback',
    inrAdd: 1500,
    usdAdd: 30,
    daysAdd: 1,
  },
  {
    id: 'copy-positioning',
    label: 'Anti-Slop Copy & Positioning Rewrite',
    detail: 'Remove generic AI buzzwords and write high-converting headlines',
    inrAdd: 1000,
    usdAdd: 20,
    daysAdd: 1,
  },
  {
    id: 'playbook-session',
    label: '1-on-1 Live Craft Walkthrough',
    detail: '60-minute session teaching your team how to maintain the aesthetic',
    inrAdd: 1500,
    usdAdd: 29,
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
    multiplier: 1.25,
    dayFactor: 0.65,
  },
];
