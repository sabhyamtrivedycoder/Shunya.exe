'use client';

import { useState } from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { TiltCard } from '@/components/three/TiltCard';
import { CASE_STUDIES, type CaseStudy } from '@/data/agencyData';

type CategoryFilter = 'All' | CaseStudy['category'];

const CATEGORIES: CategoryFilter[] = ['All', 'Design Craft', 'AI Systems', 'Spatial & 3D'];

export function CaseStudies() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const filtered =
    activeCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === activeCategory);

  return (
    <section id="work" className="border-b border-zinc-800/80 bg-[#0C0C0F] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              // SHIPPED PROOF OF CRAFT
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Live platforms engineered from zero.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter case studies">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  activeCategory === category
                    ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
                    : 'border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {filtered.map((project) => (
            <TiltCard
              key={project.id}
              className="rounded-xl border border-zinc-800 bg-[#111114] transition-colors hover:border-zinc-700"
            >
              <article className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-zinc-500">
                    <span className="text-cyan-400">{project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-zinc-50">{project.title}</h3>
                  <p className="mt-2 text-sm text-zinc-300">{project.tagline}</p>

                  <div className="mt-4 space-y-2 rounded-lg border border-zinc-800/80 bg-zinc-950 p-3.5 text-xs">
                    <div>
                      <span className="font-mono text-zinc-500">CRAFT FOCUS: </span>
                      <span className="text-zinc-300">{project.craftFocus}</span>
                    </div>
                    <div>
                      <span className="font-mono text-zinc-500">RESULT: </span>
                      <span className="text-emerald-400">{project.outcome}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/80 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 font-mono text-xs">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-zinc-100"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      Code
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-400 transition-colors hover:text-emerald-300"
                    >
                      Live
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
