import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Terminal } from 'lucide-react';
import { PROOF_METRICS } from '../../data/agencyData';

interface HeroProps {
  onOpenBrief: () => void;
}

const AUDIT_CHECKS = [
  { rule: 'Typography scale & pairing', status: 'PASS', detail: 'Space Grotesk + JetBrains Mono' },
  { rule: 'Generic purple-blur removal', status: 'FIXED', detail: 'Replaced with #09090B surface hierarchy' },
  { rule: 'Interactive product proof', status: 'ACTIVE', detail: 'Live Before/After Craft Lab mounted' },
  { rule: 'India (INR) + Global (USD)', status: 'READY', detail: 'Dual-market scope estimator synced' },
];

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
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-zinc-800 bg-[#111114] shadow-2xl">
              <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3 font-mono text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                  <span>shunya-audit.exe</span>
                </div>
                <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400">
                  LIVE DIAGNOSTIC
                </span>
              </div>

              <div className="space-y-3 p-4 font-mono text-xs">
                <div className="rounded-md border border-zinc-800/90 bg-zinc-950 p-3 text-zinc-400">
                  <span className="text-zinc-600">$</span> npx shunya-audit --target your-site
                  <div className="mt-1 text-emerald-400">
                    &gt; Detected: 4 common AI-template tells. Applying craft pass...
                  </div>
                </div>

                {AUDIT_CHECKS.map((item) => (
                  <div
                    key={item.rule}
                    className="flex items-start justify-between gap-3 rounded-md border border-zinc-800/70 bg-zinc-950/60 p-3"
                  >
                    <div>
                      <div className="text-zinc-200">{item.rule}</div>
                      <div className="mt-0.5 text-[11px] text-zinc-500">{item.detail}</div>
                    </div>
                    <span className="shrink-0 rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
