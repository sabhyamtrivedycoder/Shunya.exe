'use client';

import { ArrowRight, Check } from 'lucide-react';
import { TiltCard } from '@/components/three/TiltCard';
import type { BriefPrefill } from '@/components/ui/BriefModal';
import { SERVICES } from '@/data/agencyData';

interface ServicesMatrixProps {
  onSelectService: (prefill: BriefPrefill) => void;
}

export function ServicesMatrix({ onSelectService }: ServicesMatrixProps) {
  return (
    <section id="services" className="border-b border-zinc-800/80 bg-[#09090B] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              // HOW WE WORK WITH YOU
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Done-for-you makeovers, or learn to master it yourself.
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Built for indie hackers, funded startups, and agencies shipping fast with AI tools.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service) => (
            <TiltCard
              key={service.id}
              className="rounded-xl border border-zinc-800 bg-[#111114] transition-colors hover:border-zinc-700"
            >
              <div className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-zinc-500">[{service.index}]</span>
                    <span className="rounded border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 text-[11px] text-emerald-400">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-zinc-50">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{service.summary}</p>
                </div>

                <div className="mt-5 border-t border-zinc-800/80 pt-4">
                  <ul className="space-y-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-zinc-300">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectService({
                        sourceLabel: service.title,
                        estimatedBudget: 'Configured per scope',
                        estimatedTimeline: '48-72h sprint',
                        selectedModules: service.deliverables,
                      })
                    }
                    className="mt-5 inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-950 px-3.5 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-400 cursor-pointer"
                  >
                    Book {service.title}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
