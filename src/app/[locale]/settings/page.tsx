'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Moon, Sun, Laptop, LogOut, Globe, Coins, Camera, Save } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { useWorkspace } from '@/components/providers/WorkspaceProvider';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { updateProfile } from '@/lib/api';

export default function SettingsPage() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('Settings');
  
  const { data: session, update: updateSession } = useSession();
  const { currency, setCurrency } = useCurrency();
  const { addWorkspace } = useWorkspace();
  const { theme, setTheme } = useTheme();
  
  const [mounted, setMounted] = useState(false);
  
  // Profile state
  const [name, setName] = useState(session?.user?.name || '');
  const [image, setImage] = useState(session?.user?.image || '');
  const [savingProfile, setSavingProfile] = useState(false);
  
  // Workspace state
  const [wsName, setWsName] = useState('');
  const [wsType, setWsType] = useState('personal');

  useEffect(() => {
    setMounted(true);
    if (session?.user) {
      setName(session.user.name || '');
      setImage(session.user.image || '');
    }
  }, [session]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    setSavingProfile(true);
    try {
      await updateProfile({ name, image });
      await updateSession({ name, image }); // Trigger NextAuth update
      alert('Profil berhasil diperbarui!');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Gagal menyimpan profil');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAddWorkspace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wsName.trim()) return;
    await addWorkspace(wsName, wsType);
    setWsName('');
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value;
    router.replace(pathname, { locale: nextLocale });
  };

  if (!mounted) return null;

  return (
    <div className="space-y-8 max-w-3xl mx-auto pb-24">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t("title") || "Settings"}</h1>
        <p className="text-sm text-ink-muted">Kelola profil, preferensi, dan workspace Anda.</p>
      </div>

      {/* ─── Edit Profil ─── */}
      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm">
        <h2 className="text-base font-bold text-foreground mb-4">Profil Saya</h2>
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-surface border border-card-border overflow-hidden flex items-center justify-center shrink-0">
              {image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={image} alt="Avatar" className="h-full w-full object-cover" />
              ) : (
                <span className="text-xl font-bold text-ink-muted">{name.charAt(0) || 'U'}</span>
              )}
            </div>
            <div className="flex-1">
              <label className="block text-xs font-medium text-ink-muted mb-1">URL Foto Profil</label>
              <div className="relative">
                <Camera className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
                <input 
                  type="url" 
                  value={image} 
                  onChange={(e) => setImage(e.target.value)} 
                  placeholder="https://example.com/foto.jpg" 
                  className="w-full rounded-lg border border-card-border p-2 pl-9 text-sm bg-surface text-ink focus:ring-brand"
                />
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-xs font-medium text-ink-muted mb-1">Nama Lengkap</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required
                className="w-full rounded-lg border border-card-border p-2 text-sm bg-surface text-ink focus:ring-brand"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-medium text-ink-muted mb-1">Email (Tidak dapat diubah)</label>
              <input 
                type="email" 
                value={session?.user?.email || ''} 
                disabled
                className="w-full rounded-lg border border-card-border p-2 text-sm bg-surface-border/50 text-ink-muted cursor-not-allowed"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button type="submit" disabled={savingProfile} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand text-white text-sm font-medium hover:bg-brand/90 disabled:opacity-50">
              <Save className="h-4 w-4" /> {savingProfile ? 'Menyimpan...' : 'Simpan Profil'}
            </button>
          </div>
        </form>
      </div>

      {/* ─── Preferences ─── */}
      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm">
        <h2 className="text-base font-bold text-foreground mb-6">Preferensi</h2>
        
        <div className="space-y-6">
          {/* Language */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-medium text-foreground">
                <Globe className="h-4 w-4 text-brand" /> Bahasa
              </div>
              <p className="text-xs text-ink-muted mt-1">Pilih bahasa antarmuka aplikasi.</p>
            </div>
            <select value={locale} onChange={handleLanguageChange} className="rounded-lg border border-card-border p-2 text-sm bg-surface text-ink w-full md:w-64 focus:ring-brand">
              <option value="id">Bahasa Indonesia (ID)</option>
              <option value="en">English (EN)</option>
            </select>
          </div>

          <div className="h-px bg-card-border w-full" />

          {/* Currency */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-medium text-foreground">
                <Coins className="h-4 w-4 text-brand" /> Mata Uang
              </div>
              <p className="text-xs text-ink-muted mt-1">
                {locale === 'id' ? 'Bahasa Indonesia terkunci menggunakan IDR.' : 'Pilih mata uang tampilan.'}
              </p>
            </div>
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} disabled={locale === 'id'} className="rounded-lg border border-card-border p-2 text-sm bg-surface text-ink w-full md:w-64 focus:ring-brand disabled:opacity-50 disabled:cursor-not-allowed">
              <option value="IDR">IDR - Rupiah</option>
              <option value="USD">USD - US Dollar</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="EUR">EUR - Euro</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="SGD">SGD - Singapore Dollar</option>
              <option value="JPY">JPY - Japanese Yen</option>
            </select>
          </div>

          <div className="h-px bg-card-border w-full" />

          {/* Theme */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-medium text-foreground">
                {theme === 'dark' ? <Moon className="h-4 w-4 text-brand" /> : <Sun className="h-4 w-4 text-brand" />} Tema Tampilan
              </div>
            </div>
            <div className="flex bg-surface border border-card-border rounded-lg overflow-hidden shrink-0">
              <button onClick={() => setTheme('light')} className={`px-3 py-1.5 text-xs font-medium flex items-center gap-1.5 ${theme === 'light' ? 'bg-brand text-white' : 'text-ink-muted hover:bg-card-border'}`}>
                <Sun className="h-3 w-3" /> Light
              </button>
              <button onClick={() => setTheme('dark')} className={`px-3 py-1.5 text-xs font-medium flex items-center gap-1.5 ${theme === 'dark' ? 'bg-brand text-white' : 'text-ink-muted hover:bg-card-border'}`}>
                <Moon className="h-3 w-3" /> Dark
              </button>
              <button onClick={() => setTheme('system')} className={`px-3 py-1.5 text-xs font-medium flex items-center gap-1.5 ${theme === 'system' ? 'bg-brand text-white' : 'text-ink-muted hover:bg-card-border'}`}>
                <Laptop className="h-3 w-3" /> System
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Workspace ─── */}
      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm">
        <h2 className="text-base font-bold text-foreground mb-4">Workspace</h2>
        <p className="text-sm text-ink-muted mb-4">Buat ruang kerja baru untuk memisahkan pencatatan (misal: Keluarga, Bisnis).</p>
        <form onSubmit={handleAddWorkspace} className="flex flex-col md:flex-row gap-3 items-end">
          <div className="flex-1 w-full">
            <label className="block text-xs font-medium text-ink-muted mb-1">Nama Workspace</label>
            <input type="text" value={wsName} onChange={(e) => setWsName(e.target.value)} placeholder="Contoh: Keluarga Budi" className="w-full rounded-lg border border-card-border p-2 text-sm bg-surface text-ink focus:ring-brand" />
          </div>
          <div className="w-full md:w-48">
            <label className="block text-xs font-medium text-ink-muted mb-1">Tipe</label>
            <select value={wsType} onChange={(e) => setWsType(e.target.value)} className="w-full rounded-lg border border-card-border p-2 text-sm bg-surface text-ink focus:ring-brand">
              <option value="personal">Personal</option>
              <option value="family">Family</option>
              <option value="business">Business</option>
            </select>
          </div>
          <button type="submit" className="w-full md:w-auto px-4 py-2 rounded-lg bg-brand text-white text-sm font-medium hover:bg-brand/90 transition">Tambah Workspace</button>
        </form>
      </div>

      {/* ─── Logout / About ─── */}
      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-foreground mb-1">Tentang Aplikasi</h2>
          <p className="text-xs text-ink-muted">Ganakara v0.9.0 — Personal & Family Finance</p>
        </div>
        <button onClick={() => signOut({ callbackUrl: '/login' })} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-semantic-expense/30 text-semantic-expense hover:bg-semantic-expense/10 transition text-sm font-medium">
          <LogOut className="h-4 w-4" /> Log Out
        </button>
      </div>
    </div>
  );
}
