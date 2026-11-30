'use client';

import { SessionProvider } from 'next-auth/react';
import { ThemeProvider } from 'next-themes';
import { CurrencyProvider } from './CurrencyProvider';
import { type ThemeProviderProps } from 'next-themes';

export function Providers({ children, ...props }: ThemeProviderProps) {
  return (
    <SessionProvider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem {...props}>
          <CurrencyProvider>
        {children}
      </CurrencyProvider>
        </ThemeProvider>
    </SessionProvider>
  );
}
