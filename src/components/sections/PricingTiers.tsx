'use client';

import { ArrowRight, Check } from 'lucide-react';
import { TiltCard } from '@/components/three/TiltCard';
import { useMarket } from '@/context/MarketContext';
import { PRICING_TIERS } from '@/data/agencyData';
import type { BriefPrefill } from '@/components/ui/BriefModal';

interface PricingTiersProps {
  onSelectTier: (prefill: BriefPrefill) => void;
}

export function PricingTiers({ onSelectTier }: PricingTiersProps) {
  const { formatPrice } = useMarket();

  return (
    <section id="pricing" className="border-b border-zinc-800/80 bg-[#0C0C0F] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            // TRANSPARENT ENGAGEMENTS
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Fixed-scope sprints. No bloated retainers.
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Switch between INR and USD anytime. Pay via UPI/Razorpay in India or international card/wire globally.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const priceLabel = formatPrice(tier.inrPrice, tier.usdPrice);
            return (
              <TiltCard
                key={tier.id}
                maxTilt={4}
                className={`rounded-xl border ${
                  tier.highlighted
                    ? 'border-emerald-500/50 bg-[#111413] shadow-2xl'
                    : 'border-zinc-800 bg-[#111114]'
                }`}
              >
                <div className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span
                        className={
                          tier.highlighted
                            ? 'rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-400'
                            : 'text-zinc-500'
                        }
                      >
                        {tier.badge}
                      </span>
                      <span className="text-zinc-400">{tier.turnaround}</span>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold text-zinc-50">{tier.name}</h3>
                    <p className="mt-2 text-sm text-zinc-400">{tier.description}</p>

                    <div className="mt-6 border-y border-zinc-800/80 py-4">
                      <span className="font-mono text-3xl font-bold tracking-tight text-zinc-50">
                        {priceLabel}
                      </span>
                      <span className="ml-2 font-mono text-xs text-zinc-500">/ {tier.cadence}</span>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-xs text-zinc-300">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectTier({
                        sourceLabel: tier.name,
                        estimatedBudget: `${priceLabel} (${tier.cadence})`,
                        estimatedTimeline: tier.turnaround,
                        selectedModules: tier.features,
                      })
                    }
                    className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                      tier.highlighted
                        ? 'bg-emerald-500 text-zinc-950 hover:bg-emerald-400'
                        : 'border border-zinc-700 bg-zinc-950 text-zinc-100 hover:border-zinc-500'
                    }`}
                  >
                    Select {tier.name}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
