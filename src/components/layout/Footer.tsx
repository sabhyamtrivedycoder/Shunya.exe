'use client';

import { ArrowUpRight } from 'lucide-react';
import { AGENCY_CONTACT } from '../../data/agencyData';

interface FooterProps {
  onOpenBrief: () => void;
}

export function Footer({ onOpenBrief }: FooterProps) {
  return (
    <footer className="border-t border-zinc-800 bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-8 border-b border-zinc-800/80 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              // READY WHEN YOUR REPO IS
            </p>
            <h2 className="mt-2 max-w-xl text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Stop losing trust to default AI templates. Ship something unmistakably yours.
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenBrief}
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 cursor-pointer"
          >
            Start a Makeover or Coaching Sprint
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div>
            <span className="text-zinc-200">shunya.exe</span> — Founded by {AGENCY_CONTACT.founder} ({AGENCY_CONTACT.location})
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${AGENCY_CONTACT.email}`}
              className="text-zinc-400 transition-colors hover:text-zinc-100"
            >
              {AGENCY_CONTACT.email}
            </a>
            <a
              href={AGENCY_CONTACT.github}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-400 transition-colors hover:text-zinc-100"
            >
              GitHub
            </a>
            <a
              href={AGENCY_CONTACT.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-400 transition-colors hover:text-zinc-100"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
