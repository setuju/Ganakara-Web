'use client';

import { SessionProvider } from 'next-auth/react';
import { ThemeProvider } from 'next-themes';
import { type ThemeProviderProps } from 'next-themes';
import { CurrencyProvider } from './CurrencyProvider';
import { WorkspaceProvider } from './WorkspaceProvider';
import { ServiceWorkerRegistrar } from './ServiceWorkerRegistrar';

export function Providers({ children, ...props }: ThemeProviderProps) {
  return (
    <SessionProvider>
      <WorkspaceProvider>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem {...props}>
          <CurrencyProvider>
            <ServiceWorkerRegistrar />
            {children}
          </CurrencyProvider>
        </ThemeProvider>
      </WorkspaceProvider>
    </SessionProvider>
  );
}
