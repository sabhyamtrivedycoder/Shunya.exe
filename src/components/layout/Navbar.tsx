'use client';

import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CurrencyToggle } from '../ui/CurrencyToggle';

interface NavbarProps {
  onOpenBrief: () => void;
}

const NAV_LINKS = [
  { href: '#before-after', label: 'Before / After' },
  { href: '#playbook', label: 'Learn Craft' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#estimator', label: 'Estimator' },
  { href: '#pricing', label: 'Pricing' },
];

export function Navbar({ onOpenBrief }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090B]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-zinc-800 bg-zinc-950 font-mono text-xs font-bold text-emerald-400">
            0
          </span>
          <span className="font-mono text-sm font-semibold tracking-tight text-zinc-50">
            shunya<span className="text-emerald-400">.exe</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-50"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <CurrencyToggle />
          <button
            type="button"
            onClick={onOpenBrief}
            className="inline-flex items-center gap-1.5 rounded-md bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 cursor-pointer"
          >
            Upgrade My Site
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <CurrencyToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="rounded-md border border-zinc-800 p-2 text-zinc-300 hover:text-zinc-50 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-800 bg-[#09090B] px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-xs uppercase tracking-wider text-zinc-300 hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBrief();
              }}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-md bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 cursor-pointer"
            >
              Upgrade My Site
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
