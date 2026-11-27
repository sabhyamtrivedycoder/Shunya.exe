'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, X } from 'lucide-react';
import { AGENCY_CONTACT } from '../../data/agencyData';

export interface BriefPrefill {
  sourceLabel: string;
  estimatedBudget: string;
  estimatedTimeline: string;
  selectedModules: string[];
}

interface BriefModalProps {
  open: boolean;
  onClose: () => void;
  prefill: BriefPrefill | null;
}

export function BriefModal({ open, onClose, prefill }: BriefModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [siteUrl, setSiteUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const buildBriefText = () => {
    const lines = [
      `Client Name: ${name || 'Not provided'}`,
      `Client Email: ${email || 'Not provided'}`,
      `Current Site / Repo URL: ${siteUrl || 'Starting from scratch'}`,
      `Package / Track: ${prefill?.sourceLabel ?? 'Custom Inquiry'}`,
      `Estimated Range: ${prefill?.estimatedBudget ?? 'Custom'}`,
      `Target Timeline: ${prefill?.estimatedTimeline ?? 'Flexible'}`,
      `Modules: ${prefill?.selectedModules.length ? prefill.selectedModules.join(', ') : 'Core makeover / audit'}`,
      `Goals & Pain Points: ${notes || 'Make my vibe-coded website look custom-crafted.'}`,
    ];
    return lines.join('\n');
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `[shunya.exe] Project Brief: ${prefill?.sourceLabel ?? 'Website Makeover'}`
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${AGENCY_CONTACT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-modal-title"
    >
      <div className="relative w-full max-w-xl rounded-xl border border-zinc-800 bg-[#111114] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              // PROJECT BRIEF TRANSMISSION
            </p>
            <h3 id="brief-modal-title" className="mt-1 text-xl font-semibold text-zinc-50">
              Lock Scope with shunya.exe
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md border border-zinc-800 p-1.5 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {prefill && (
          <div className="mt-4 rounded-lg border border-zinc-800 bg-zinc-950/90 p-3.5 font-mono text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 text-zinc-300">
              <span>TRACK: {prefill.sourceLabel}</span>
              <span className="text-emerald-400">{prefill.estimatedBudget}</span>
            </div>
            <div className="mt-1.5 text-zinc-500">
              TIMELINE: {prefill.estimatedTimeline}
              {prefill.selectedModules.length > 0 && ` | MODULES: ${prefill.selectedModules.length}`}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="brief-name" className="block font-mono text-xs text-zinc-400">
                YOUR NAME
              </label>
              <input
                id="brief-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Mehta"
                className="mt-1.5 w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="brief-email" className="block font-mono text-xs text-zinc-400">
                WORK EMAIL
              </label>
              <input
                id="brief-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="founder@company.com"
                className="mt-1.5 w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="brief-url" className="block font-mono text-xs text-zinc-400">
              CURRENT VIBE-CODED URL OR GITHUB REPO (OPTIONAL)
            </label>
            <input
              id="brief-url"
              type="text"
              value={siteUrl}
              onChange={(e) => setSiteUrl(e.target.value)}
              placeholder="https://my-app.lovable.app or github.com/user/repo"
              className="mt-1.5 w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="brief-notes" className="block font-mono text-xs text-zinc-400">
              WHAT FEELS OFF RIGHT NOW?
            </label>
            <textarea
              id="brief-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Built it in Bolt/Cursor, but the hero looks generic and mobile spacing breaks..."
              className="mt-1.5 w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-zinc-800 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-800 bg-zinc-950 px-4 py-2.5 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-50 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'COPIED BRIEF' : 'COPY STRUCTURED BRIEF'}
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 cursor-pointer"
            >
              <Mail className="h-4 w-4" />
              Send via Email
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
