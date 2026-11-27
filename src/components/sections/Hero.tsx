'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PROOF_METRICS } from '@/data/agencyData';

const HeroCraftScene = dynamic(
  () => import('@/components/three/HeroCraftScene').then((mod) => mod.HeroCraftScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[400px] w-full items-center justify-center rounded-xl border border-zinc-800 bg-[#0D0D10] font-mono text-xs text-zinc-500 sm:h-[450px]">
        Initializing WebGL Craft Core...
      </div>
    ),
  }
);

interface HeroProps {
  onOpenBrief: () => void;
}

export function Hero({ onOpenBrief }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-zinc-800/80 bg-editorial-grid">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/90 px-3 py-1 font-mono text-xs text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              VIBE-CODED TO CUSTOM CRAFT — INDIA &amp; GLOBAL
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Your vibe-coded site works. Now make it look{' '}
              <span className="text-emerald-400">unforgettable.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              shunya.exe is a design-engineering studio that transforms generic Lovable, Bolt, v0, and Cursor sites into custom-crafted products — and teaches builders how to never ship AI-slop UI again.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenBrief}
                className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 cursor-pointer"
              >
                Upgrade My Website
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#before-after"
                className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-950 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:text-zinc-50"
              >
                <Sparkles className="h-4 w-4 text-cyan-400" />
                See Before vs After
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-zinc-800/80 pt-6 sm:grid-cols-4">
              {PROOF_METRICS.map((metric) => (
                <div key={metric.label}>
                  <div className="font-mono text-sm font-semibold text-zinc-100">{metric.value}</div>
                  <div className="mt-0.5 text-xs text-zinc-500">{metric.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="min-w-0 lg:col-span-5"
          >
            <HeroCraftScene />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
