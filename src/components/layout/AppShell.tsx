'use client';

import { Link, usePathname } from '@/i18n/navigation';
import { Home, BookOpen, Layers, PieChart, Settings, LogOut, Coins, Target, HandCoins } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { CurrencySwitcher } from '../ui/CurrencySwitcher';
import { WorkspaceSwitcher } from './WorkspaceSwitcher';
import { cn } from '@/lib/utils';
import { useSession, signOut } from 'next-auth/react';
import { AssistantWidget } from '../assistant/AssistantWidget';
import { QuickActionFab } from './QuickActionFab';
import { useTranslations } from 'next-intl';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const t = useTranslations('Nav');

  const NAV_ITEMS = [
    { name: t('dashboard'), href: '/', icon: Home },
    { name: t('journal'), href: '/journal', icon: BookOpen },
    { name: t('ledger'), href: '/ledger', icon: Layers },
    { name: t('reports'), href: '/reports', icon: PieChart },
    { name: t('budgeting'), href: '/budgeting', icon: Target },
    { name: t('debt'), href: '/debt', icon: HandCoins },
    { name: t('currency'), href: '/currency', icon: Coins },
  ];

  // Jangan tampilkan sidebar di halaman login
  if (pathname === '/login') return <>{children}</>;

  return (
    <div className="flex min-h-screen bg-background text-foreground transition-colors duration-200">
      <aside className="hidden md:flex w-64 flex-col border-r border-card-border bg-card px-4 py-6">
        <div className="flex items-center gap-3 px-2 mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white font-bold text-xl shadow-sm">G</div>
          <span className="text-xl font-bold tracking-tight">Ganakara</span>
        </div>
        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href} className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive ? "bg-brand/10 text-brand dark:bg-brand/20 dark:text-brand-hover" : "text-ink-muted hover:bg-surface dark:hover:bg-surface-border/50 hover:text-ink dark:hover:text-foreground"
              )}>
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto pt-4 border-t border-card-border space-y-1">
          <Link href="/settings" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-ink-muted hover:bg-surface dark:hover:bg-surface-border/50 transition-colors">
            <Settings className="h-5 w-5" /> {t('settings')}
          </Link>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-card-border bg-card px-4 md:px-8">
          <div className="flex items-center gap-2 md:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white font-bold">G</div>
            <span className="text-lg font-bold tracking-tight">Ganakara</span>
          </div>
          <div className="hidden md:block text-sm font-medium text-ink-muted">{t('summary')}</div>

          <div className="flex items-center gap-3">
            <CurrencySwitcher />
            <WorkspaceSwitcher />
            <LanguageSwitcher />
            <ThemeToggle />

            {session ? (
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={session.user?.image || ''} alt="User" className="h-9 w-9 rounded-full border border-card-border bg-surface" />
                <button onClick={() => signOut({ callbackUrl: '/login' })} className="text-ink-muted hover:text-semantic-expense transition" title={t('logout')}>
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link href="/login" className="text-sm font-semibold text-brand hover:underline">{t('login')}</Link>
            )}
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
          <div className="mx-auto max-w-6xl w-full">{children}</div>
        </main>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-card-border bg-card px-2 pb-safe md:hidden">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.name} href={item.href} className={cn(
              "flex flex-col items-center justify-center w-full h-full space-y-1",
              isActive ? "text-brand" : "text-ink-muted hover:text-ink"
            )}>
              <item.icon className={cn("h-5 w-5", isActive && "fill-brand/20")} />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <AssistantWidget />
      <QuickActionFab />
    </div>
  );
}
