'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Moon, Sun, LogOut, Shield } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { CATEGORY_MAP } from '@/lib/category-emoji';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { useWorkspace } from '@/components/providers/WorkspaceProvider';
import { useLocale, useTranslations } from 'next-intl';

export default function SettingsPage() {
  const locale = useLocale();
  const t = useTranslations('Settings');
  const { currency, setCurrency } = useCurrency();
  const { addWorkspace } = useWorkspace();
  const [wsName, setWsName] = useState('');
  const [wsType, setWsType] = useState('personal');

  const handleAddWorkspace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wsName.trim()) return;
    await addWorkspace(wsName, wsType);
    setWsName('');
  };
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  // Pisahkan kategori utama berdasarkan flow
  const incomeCategories = Object.entries(CATEGORY_MAP).filter(([, meta]) => meta.flow === 'INCOME' || meta.flow === 'ALL');
  const expenseCategories = Object.entries(CATEGORY_MAP).filter(([, meta]) => meta.flow === 'EXPENSE' || meta.flow === 'ALL');

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t("title")}</h1>
        <p className="text-sm text-ink-muted">{t("subtitle")}</p>
      </div>

      {/* Profil Section */}
      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-surface-border overflow-hidden border-2 border-card-border shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Jack" alt="Avatar" className="h-full w-full" />
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-bold text-foreground">Jack (Demo Mode)</h2>
          <p className="text-sm text-ink-muted">jack@example.com</p>
          <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-medium text-brand">
            <Shield className="h-3 w-3" /> Local Session
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm mb-8">
<h2 className="text-base font-bold text-foreground mb-4">{t("currency")}</h2>
{locale === "id" ? (
  <p className="text-sm text-ink-muted">{t("currencyIDR")}</p>
) : (
  <div>
    <p className="text-sm text-ink-muted mb-2">{t("currencyEN")}</p>
    <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="rounded-lg border p-2 text-sm bg-surface text-ink w-full max-w-xs focus:ring-brand">
      <option value="USD">USD - US Dollar</option>
      <option value="GBP">GBP - British Pound</option>
      <option value="EUR">EUR - Euro</option>
      <option value="AUD">AUD - Australian Dollar</option>
      <option value="CAD">CAD - Canadian Dollar</option>
      <option value="SGD">SGD - Singapore Dollar</option>
      <option value="JPY">JPY - Japanese Yen</option>
    </select>
  </div>
)}
</div>

        {/* Workspace Section */}
        <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm mb-8">
          <h2 className="text-base font-bold text-foreground mb-4">Workspace</h2>
          <form onSubmit={handleAddWorkspace} className="flex flex-col md:flex-row gap-3 items-end">
            <div className="flex-1 w-full">
              <label className="block text-sm font-medium text-ink-muted mb-1">Nama Workspace Baru</label>
              <input value={wsName} onChange={e=>setWsName(e.target.value)} className="w-full rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink" placeholder="Contoh: Bisnis Kopi" />
            </div>
            <div className="w-full md:w-auto">
              <label className="block text-sm font-medium text-ink-muted mb-1">Tipe</label>
              <select value={wsType} onChange={e=>setWsType(e.target.value)} className="w-full rounded-lg border p-2 text-sm bg-surface dark:bg-surface-border/20 text-ink">
                <option value="personal">Pribadi</option>
                <option value="family">Keluarga</option>
                <option value="business">Bisnis</option>
              </select>
            </div>
            <button type="submit" className="w-full md:w-auto bg-brand text-white px-4 py-2 rounded-lg font-medium hover:bg-brand-hover h-[38px]">Tambah</button>
          </form>
        </div>

        {/* Tampilan Section */}
      <div className="rounded-2xl border border-card-border bg-card overflow-hidden shadow-sm">
        <div className="p-6 border-b border-card-border">
          <h2 className="text-base font-bold text-foreground mb-4">{t("theme")}</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Tema Aplikasi</p>
              <p className="text-sm text-ink-muted">{t("themeDesc")}</p>
            </div>
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 ${theme === 'dark' ? 'bg-brand' : 'bg-surface-border'}`}
              >
                <span className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-lg transition-transform ${theme === 'dark' ? 'translate-x-7' : 'translate-x-1'}`} />
                <span className="absolute inset-0 flex items-center justify-between px-1.5 pointer-events-none">
                  <Sun className={`h-4 w-4 text-amber-500 transition-opacity ${theme === 'dark' ? 'opacity-0' : 'opacity-100'}`} />
                  <Moon className={`h-4 w-4 text-brand transition-opacity ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`} />
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="p-6 bg-surface/30 dark:bg-surface-border/10">
          <div className="flex items-center justify-between text-sm text-ink-muted">
            <span>Versi Aplikasi</span>
            <span className="font-mono">v0.6.0 (Alpha)</span>
          </div>
        </div>
      </div>

      {/* Kategori Section */}
      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm space-y-6">
        <div>
          <h2 className="text-base font-bold text-foreground">Kategori Tersedia</h2>
          <p className="text-sm text-ink-muted mb-4">Digunakan secara otomatis oleh AI Parser.</p>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-semantic-income mb-2">Pemasukan</h3>
              <div className="flex flex-wrap gap-2">
                {incomeCategories.map(([key, meta]) => (
                  <span key={key} className="inline-flex items-center gap-1 rounded-md bg-surface dark:bg-surface-border/20 px-2 py-1 text-xs font-medium border border-card-border">
                    {meta.emoji} {meta.label}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-semantic-expense mb-2">Pengeluaran</h3>
              <div className="flex flex-wrap gap-2">
                {expenseCategories.map(([key, meta]) => (
                  <span key={key} className="inline-flex items-center gap-1 rounded-md bg-surface dark:bg-surface-border/20 px-2 py-1 text-xs font-medium border border-card-border">
                    {meta.emoji} {meta.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm">
        <h2 className="text-base font-bold text-foreground mb-4">Sesi & Keamanan</h2>
        <Button variant="secondary" className="w-full md:w-auto text-semantic-expense hover:bg-semantic-expense/10 hover:border-semantic-expense/30 hover:text-semantic-expense">
          <LogOut className="mr-2 h-4 w-4" /> Keluar Akun
        </Button>
        <p className="text-xs text-ink-muted mt-3">*Fitur NextAuth (Google/GitHub) akan diimplementasikan pada tahap berikutnya.</p>
      </div>

    </div>
  );
}
