'use client';

import { useMarket } from '../../context/MarketContext';

export function CurrencyToggle() {
  const { currency, setCurrency } = useMarket();

  return (
    <div
      className="inline-flex items-center rounded-md border border-zinc-800 bg-zinc-950 p-0.5 font-mono text-xs"
      role="group"
      aria-label="Select pricing currency"
    >
      <button
        type="button"
        onClick={() => setCurrency('INR')}
        className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
          currency === 'INR'
            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
            : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
        }`}
      >
        INR
      </button>
      <button
        type="button"
        onClick={() => setCurrency('USD')}
        className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
          currency === 'USD'
            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
            : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
        }`}
      >
        USD
      </button>
    </div>
  );
}
