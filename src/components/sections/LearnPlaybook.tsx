'use client';

import { useState } from 'react';
import { BookOpen, Check, Copy } from 'lucide-react';
import { TiltCard } from '@/components/three/TiltCard';
import { CRAFT_LESSONS } from '@/data/agencyData';

export function LearnPlaybook() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyRule = async (id: string, fixTitle: string, ruleOfThumb: string) => {
    const promptSnippet = `Design Rule (${fixTitle}): ${ruleOfThumb}`;
    try {
      await navigator.clipboard.writeText(promptSnippet);
    } catch {
      // Clipboard API fallback ignored if restricted
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  return (
    <section id="playbook" className="border-b border-zinc-800/80 bg-[#0C0C0F] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            // LEARN THE CRAFT — FIELD PLAYBOOK
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Four rules we teach every builder to fix vibe-coded UIs.
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Copy any rule straight into your AI coding prompt, or book a 1-on-1 teardown to apply them across your entire repository.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CRAFT_LESSONS.map((lesson) => {
            const isCopied = copiedId === lesson.id;
            return (
              <TiltCard
                key={lesson.id}
                className="rounded-xl border border-zinc-800 bg-[#111114] transition-colors hover:border-zinc-700"
              >
                <article className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-emerald-400">{lesson.step}</span>
                      <BookOpen className="h-3.5 w-3.5 text-zinc-500" />
                    </div>

                    <div className="mt-3 rounded-md border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs text-amber-200/90">
                      <span className="font-mono uppercase text-amber-400">Symptom: </span>
                      {lesson.problem}
                    </div>

                    <h3 className="mt-4 text-lg font-semibold text-zinc-50">{lesson.fixTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{lesson.explanation}</p>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 border-t border-zinc-800/80 pt-4">
                    <div className="flex items-start gap-2 font-mono text-xs text-zinc-300">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{lesson.ruleOfThumb}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyRule(lesson.id, lesson.fixTitle, lesson.ruleOfThumb)}
                      className="inline-flex w-fit items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-400 cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          COPIED PROMPT RULE
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          COPY AI PROMPT RULE
                        </>
                      )}
                    </button>
                  </div>
                </article>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
