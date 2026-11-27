'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

export type CurrencyCode = 'INR' | 'USD';

interface MarketContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  toggleCurrency: () => void;
  formatPrice: (inr: number, usd: number) => string;
  formatRange: (inrMin: number, inrMax: number, usdMin: number, usdMax: number) => string;
}

const MarketContext = createContext<MarketContextValue | null>(null);

function detectInitialCurrency(): CurrencyCode {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') {
      return 'INR';
    }
  } catch {
    // Fallback to USD if timezone lookup is unavailable
  }
  return 'USD';
}

export function MarketProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>(detectInitialCurrency);

  const toggleCurrency = () => {
    setCurrency((prev) => (prev === 'INR' ? 'USD' : 'INR'));
  };

  const formatPrice = (inr: number, usd: number): string => {
    if (currency === 'INR') {
      return `Rs ${inr.toLocaleString('en-IN')}`;
    }
    return `$${usd.toLocaleString('en-US')}`;
  };

  const formatRange = (inrMin: number, inrMax: number, usdMin: number, usdMax: number): string => {
    if (currency === 'INR') {
      return `Rs ${inrMin.toLocaleString('en-IN')} - Rs ${inrMax.toLocaleString('en-IN')}`;
    }
    return `$${usdMin.toLocaleString('en-US')} - $${usdMax.toLocaleString('en-US')}`;
  };

  return (
    <MarketContext.Provider
      value={{
        currency,
        setCurrency,
        toggleCurrency,
        formatPrice,
        formatRange,
      }}
    >
      {children}
    </MarketContext.Provider>
  );
}

export function useMarket(): MarketContextValue {
  const ctx = useContext(MarketContext);
  if (!ctx) {
    throw new Error('useMarket must be used within a MarketProvider');
  }
  return ctx;
}
