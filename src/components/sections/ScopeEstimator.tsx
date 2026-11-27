'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, Check, SlidersHorizontal } from 'lucide-react';
import { useMarket } from '../../context/MarketContext';
import { DELIVERY_SPEEDS, START_POINTS, UPGRADE_MODULES } from '../../data/estimatorConfig';
import type { BriefPrefill } from '../ui/BriefModal';

interface ScopeEstimatorProps {
  onLockScope: (prefill: BriefPrefill) => void;
}

export function ScopeEstimator({ onLockScope }: ScopeEstimatorProps) {
  const { formatPrice, formatRange, currency } = useMarket();
  const [startId, setStartId] = useState<string>(START_POINTS[0].id);
  const [selectedModuleIds, setSelectedModuleIds] = useState<string[]>([
    'design-tokens',
    'copy-positioning',
  ]);
  const [speedId, setSpeedId] = useState<string>(DELIVERY_SPEEDS[0].id);

  const toggleModule = (id: string) => {
    setSelectedModuleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calculation = useMemo(() => {
    const startPoint = START_POINTS.find((s) => s.id === startId) ?? START_POINTS[0];
    const speed = DELIVERY_SPEEDS.find((sp) => sp.id === speedId) ?? DELIVERY_SPEEDS[0];
    const activeModules = UPGRADE_MODULES.filter((m) => selectedModuleIds.includes(m.id));

    const inrSubtotal =
      startPoint.inrBase + activeModules.reduce((acc, item) => acc + item.inrAdd, 0);
    const usdSubtotal =
      startPoint.usdBase + activeModules.reduce((acc, item) => acc + item.usdAdd, 0);

    const inrFinal = Math.round((inrSubtotal * speed.multiplier) / 500) * 500;
    const usdFinal = Math.round((usdSubtotal * speed.multiplier) / 10) * 10;

    const rawDays = startPoint.days + activeModules.reduce((acc, item) => acc + item.daysAdd, 0);
    const estimatedDays = Math.max(1, Math.round(rawDays * speed.dayFactor));

    return {
      startPoint,
      speed,
      activeModules,
      inrMin: inrFinal,
      inrMax: Math.round((inrFinal * 1.2) / 500) * 500,
      usdMin: usdFinal,
      usdMax: Math.round((usdFinal * 1.2) / 10) * 10,
      estimatedDays,
    };
  }, [startId, selectedModuleIds, speedId]);

  const budgetLabel = formatRange(
    calculation.inrMin,
    calculation.inrMax,
    calculation.usdMin,
    calculation.usdMax
  );
  const timelineLabel = `${calculation.estimatedDays} day${calculation.estimatedDays > 1 ? 's' : ''} (${calculation.speed.label})`;

  return (
    <section id="estimator" className="border-b border-zinc-800/80 bg-[#09090B] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            // INTERACTIVE SCOPE ESTIMATOR
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Configure your makeover or coaching sprint.
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Select where your project is today and the craft upgrades you need. Pricing updates live in {currency}.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                01. STARTING POINT
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {START_POINTS.map((item) => {
                  const active = item.id === startId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setStartId(item.id)}
                      className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-emerald-500/60 bg-emerald-500/10'
                          : 'border-zinc-800 bg-[#111114] hover:border-zinc-700'
                      }`}
                    >
                      <div className="text-sm font-semibold text-zinc-50">{item.label}</div>
                      <div className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {item.description}
                      </div>
                      <div className="mt-3 font-mono text-xs text-emerald-400">
                        From {formatPrice(item.inrBase, item.usdBase)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                02. CRAFT &amp; LEARNING MODULES
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {UPGRADE_MODULES.map((mod) => {
                  const selected = selectedModuleIds.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-emerald-500/60 bg-emerald-500/10'
                          : 'border-zinc-800 bg-[#111114] hover:border-zinc-700'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-medium text-zinc-100">{mod.label}</div>
                        <div className="mt-1 text-xs text-zinc-400">{mod.detail}</div>
                        <div className="mt-2 font-mono text-xs text-emerald-400">
                          +{formatPrice(mod.inrAdd, mod.usdAdd)}
                        </div>
                      </div>
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                          selected
                            ? 'border-emerald-400 bg-emerald-500 text-zinc-950'
                            : 'border-zinc-700 bg-zinc-950 text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                03. TURNAROUND SPEED
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {DELIVERY_SPEEDS.map((sp) => {
                  const active = sp.id === speedId;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => setSpeedId(sp.id)}
                      className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-cyan-500/60 bg-cyan-500/10'
                          : 'border-zinc-800 bg-[#111114] hover:border-zinc-700'
                      }`}
                    >
                      <div className="text-sm font-semibold text-zinc-50">{sp.label}</div>
                      <div className="mt-1 text-xs text-zinc-400">{sp.note}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-xl border border-zinc-800 bg-[#111114] p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4 font-mono text-xs">
                <span className="flex items-center gap-2 text-zinc-300">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-400" />
                  ESTIMATED SCOPE
                </span>
                <span className="text-emerald-400">{currency}</span>
              </div>

              <div className="mt-5">
                <div className="font-mono text-xs text-zinc-500">ESTIMATED INVESTMENT</div>
                <div className="mt-1 font-mono text-2xl font-bold tracking-tight text-zinc-50">
                  {budgetLabel}
                </div>
              </div>

              <div className="mt-4 border-t border-zinc-800/80 pt-4">
                <div className="font-mono text-xs text-zinc-500">TARGET DELIVERY</div>
                <div className="mt-1 font-mono text-sm font-medium text-cyan-400">
                  {timelineLabel}
                </div>
              </div>

              <div className="mt-4 border-t border-zinc-800/80 pt-4">
                <div className="font-mono text-xs text-zinc-500">INCLUDED IN BRIEF</div>
                <ul className="mt-2 space-y-1.5 text-xs text-zinc-300">
                  <li>· {calculation.startPoint.label}</li>
                  {calculation.activeModules.map((mod) => (
                    <li key={mod.id}>· {mod.label}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onLockScope({
                    sourceLabel: calculation.startPoint.label,
                    estimatedBudget: budgetLabel,
                    estimatedTimeline: timelineLabel,
                    selectedModules: calculation.activeModules.map((m) => m.label),
                  })
                }
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 cursor-pointer"
              >
                Lock Scope &amp; Send Brief
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
