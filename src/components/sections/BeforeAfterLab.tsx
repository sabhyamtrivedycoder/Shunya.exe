'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Eye, Layers } from 'lucide-react';
import type { BriefPrefill } from '@/components/ui/BriefModal';

const CraftLayersScene = dynamic(
  () => import('@/components/three/CraftLayersScene').then((mod) => mod.CraftLayersScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-60 w-full items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 font-mono text-xs text-zinc-500">
        Loading 3D Layer Stack...
      </div>
    ),
  }
);

type LabMode = 'vibe' | 'crafted';

interface BeforeAfterLabProps {
  onOpenBrief: (prefill?: BriefPrefill) => void;
}

const COMPARISON_NOTES: Record<
  LabMode,
  {
    badge: string;
    heading: string;
    points: string[];
  }
> = {
  vibe: {
    badge: 'DEFAULT AI PROMPT OUTPUT',
    heading: 'Why visitors instantly recognize a vibe-coded page',
    points: [
      'Unmotivated purple-pink gradients hiding weak layout alignment',
      'Buzzword copy ("Unleash Next-Gen AI Synergy") with zero specifics',
      'Three identical rounded icon cards saying almost nothing',
      'Floaty drop shadows and low-contrast muted gray text',
    ],
  },
  crafted: {
    badge: 'SHUNYA.EXE CRAFT PASS',
    heading: 'How we turn the exact same product into an authority brand',
    points: [
      'Disciplined #09090B surface contrast with crisp 1px architectural borders',
      'Concrete value proposition + verifiable numbers in the first 3 seconds',
      'Asymmetric Bento proof showing the real product workflow immediately',
      'Display + monospace font pairing with tight tracking and clear CTAs',
    ],
  },
};

export function BeforeAfterLab({ onOpenBrief }: BeforeAfterLabProps) {
  const [mode, setMode] = useState<LabMode>('crafted');
  const currentNotes = COMPARISON_NOTES[mode];

  return (
    <section id="before-after" className="border-b border-zinc-800/80 bg-[#09090B] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              // INTERACTIVE BEFORE &amp; AFTER LAB
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              See the difference between AI-generated and custom-crafted.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
              Toggle the live mockup below to inspect how shunya.exe transforms a typical vibe-coded SaaS hero and Z-depth hierarchy into a credible, high-converting product surface.
            </p>
          </div>

          <div
            className="inline-flex shrink-0 items-center rounded-lg border border-zinc-800 bg-[#111114] p-1 font-mono text-xs"
            role="tablist"
            aria-label="Toggle between generic AI output and crafted design"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'vibe'}
              onClick={() => setMode('vibe')}
              className={`rounded-md px-3.5 py-2 transition-colors cursor-pointer ${
                mode === 'vibe'
                  ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                  : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
              }`}
            >
              Before: Vibe-Coded
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'crafted'}
              onClick={() => setMode('crafted')}
              className={`rounded-md px-3.5 py-2 transition-colors cursor-pointer ${
                mode === 'crafted'
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                  : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
              }`}
            >
              After: shunya.exe
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            {mode === 'vibe' ? (
              <div className="relative overflow-hidden rounded-xl border border-purple-500/30 bg-gradient-to-br from-slate-900 via-purple-950/70 to-indigo-950 p-6 shadow-2xl">
                <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-fuchsia-500/25 blur-3xl" />
                <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-purple-200/80">
                  <span className="font-semibold">NexusFlow AI</span>
                  <button
                    type="button"
                    onClick={() => setMode('crafted')}
                    className="rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-1 text-[11px] font-medium text-white transition-opacity hover:opacity-90 cursor-pointer"
                  >
                    Get Started Free
                  </button>
                </div>

                <div className="py-8 text-center">
                  <span className="inline-block rounded-full border border-purple-400/30 bg-purple-500/20 px-3 py-1 text-[11px] text-purple-200">
                    Next-Gen AI Platform
                  </span>
                  <h3 className="mt-4 bg-gradient-to-r from-white via-purple-200 to-pink-300 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
                    Unleash Seamless AI Synergy for Your Workflow
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-purple-200/70">
                    Elevate your productivity to the next level with our cutting-edge, revolutionary cloud solution powered by intelligent automation.
                  </p>
                  <div className="mt-5 flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setMode('crafted')}
                      className="rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-purple-500/30 transition-transform hover:scale-105 cursor-pointer"
                    >
                      Start Free Trial
                    </button>
                    <a
                      href="#playbook"
                      className="rounded-full border border-white/20 px-4 py-2 text-xs text-purple-100 transition-colors hover:bg-white/10"
                    >
                      Learn More
                    </a>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {['Blazing Fast', 'Smart Insights', 'Enterprise Scale'].map((card) => (
                    <button
                      key={card}
                      type="button"
                      onClick={() => setMode('crafted')}
                      className="rounded-xl border border-white/10 bg-white/5 p-3.5 text-center backdrop-blur transition-colors hover:border-white/25 cursor-pointer"
                    >
                      <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/30 text-purple-200">
                        <Layers className="h-3.5 w-3.5" />
                      </div>
                      <div className="mt-2 text-xs font-semibold text-white">{card}</div>
                      <div className="mt-1 text-[11px] text-purple-200/60">
                        Click to see crafted upgrade.
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-zinc-800 bg-[#111114] p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-3 font-mono text-xs">
                  <div className="flex items-center gap-2 text-zinc-100">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span>nexusflow.io</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenBrief()}
                    className="rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-[11px] text-zinc-200 transition-colors hover:border-emerald-500/60 hover:text-emerald-400 cursor-pointer"
                  >
                    Book 15m Demo
                  </button>
                </div>

                <div className="grid gap-6 py-6 sm:grid-cols-12 sm:items-center">
                  <div className="sm:col-span-7">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
                      AUTOMATED SUPPORT TRIAGE
                    </p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                      Resolve 68% of WhatsApp &amp; ticket backlogs in under 12 seconds.
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                      Connect Zendesk or WhatsApp Business in 4 minutes. Verified answers pulled strictly from your docs and order API.
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <a
                        href="#estimator"
                        className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
                      >
                        Estimate This Makeover
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                      <span className="font-mono text-[11px] text-zinc-400">
                        SOC2-ready · 99.94% uptime
                      </span>
                    </div>
                  </div>

                  <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-[11px] sm:col-span-5">
                    <div className="text-zinc-500">LIVE QUEUE METRIC</div>
                    <div className="mt-2 flex items-baseline justify-between border-b border-zinc-800/80 pb-2">
                      <span className="text-zinc-400">Median Reply</span>
                      <span className="text-sm font-bold text-emerald-400">9.4s</span>
                    </div>
                    <div className="mt-2 flex items-baseline justify-between border-b border-zinc-800/80 pb-2">
                      <span className="text-zinc-400">Auto-Resolved</span>
                      <span className="text-sm font-bold text-zinc-100">1,428 / day</span>
                    </div>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-zinc-400">Escalation Accuracy</span>
                      <span className="text-sm font-bold text-cyan-400">97.2%</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-5 rounded-xl border border-zinc-800 bg-[#111114] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs">
                {mode === 'vibe' ? (
                  <AlertTriangle className="h-4 w-4 text-amber-400" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                )}
                <span className={mode === 'vibe' ? 'text-amber-300' : 'text-emerald-400'}>
                  {currentNotes.badge}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-semibold text-zinc-50">{currentNotes.heading}</h3>

              <ul className="mt-4 space-y-2.5">
                {currentNotes.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-xs text-zinc-300 sm:text-sm">
                    <Eye className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <CraftLayersScene expanded={mode === 'crafted'} />
          </div>
        </div>
      </div>
    </section>
  );
}
