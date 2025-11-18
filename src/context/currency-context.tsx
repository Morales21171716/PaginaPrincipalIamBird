"use client";

import React, { createContext, useState, useContext, ReactNode, useMemo, useEffect } from 'react';

type Currency = 'USD' | 'EUR' | 'MXN';

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatPrice: (price: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

// Approximate exchange rates relative to USD
const exchangeRates = {
  USD: 1,
  EUR: 0.93,
  MXN: 17.15,
};

interface CurrencyProviderProps {
  children: ReactNode;
}

export const CurrencyProvider: React.FC<CurrencyProviderProps> = ({ children }) => {
  const [currency, setCurrencyState] = useState<Currency>('USD');
  const [isClient, setIsClient] = useState(false);

  // Ensure client-side logic runs only after mounting
  useEffect(() => {
    setIsClient(true);
    const savedCurrency = localStorage.getItem('iambird-currency') as Currency | null;
    if (savedCurrency && ['USD', 'EUR', 'MXN'].includes(savedCurrency)) {
      setCurrencyState(savedCurrency);
    }
  }, []);

  const setCurrency = (newCurrency: Currency) => {
    setCurrencyState(newCurrency);
    localStorage.setItem('iambird-currency', newCurrency);
  };

  const formatPrice = (priceInUsd: number) => {
    // During server-side rendering or before the client has mounted, return a placeholder or default format.
    if (!isClient) {
       return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(priceInUsd);
    }

    const rate = exchangeRates[currency];
    const convertedPrice = priceInUsd * rate;

    // The `undefined` for locale uses the browser's default, which is what we want on the client.
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currency,
    }).format(convertedPrice);
  };

  const value = useMemo(() => ({
    currency,
    setCurrency,
    formatPrice,
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [currency, isClient]);

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
