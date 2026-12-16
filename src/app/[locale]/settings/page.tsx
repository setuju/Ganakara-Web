'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Moon, Sun, Laptop, LogOut, Globe, Coins, Camera, Save } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { useWorkspace } from '@/components/providers/WorkspaceProvider';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { updateProfile, fetchWorkspaceMembers, inviteWorkspaceMember, removeWorkspaceMember, type WorkspaceMember } from '@/lib/api';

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
  
  // Members state
  const [members, setMembers] = useState<WorkspaceMember[]>([]);
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('member');
  const [inviting, setInviting] = useState(false);
  const [inviteLink, setInviteLink] = useState('');

  const { currentWorkspace } = useWorkspace();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentWorkspace?.id) {
        setLoadingMembers(true);
        fetchWorkspaceMembers(currentWorkspace.id)
          .then(setMembers)
          .catch(err => console.error(err))
          .finally(() => setLoadingMembers(false));
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [currentWorkspace?.id]);

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim() || !currentWorkspace?.id) return;
    setInviting(true);
    try {
      const res = await inviteWorkspaceMember(currentWorkspace.id, inviteEmail, inviteRole);
      // Construct full URL (assuming host)
      const fullUrl = `${window.location.origin}${res.invite_url}`;
      setInviteLink(fullUrl);
      setInviteEmail('');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to invite');
    } finally {
      setInviting(false);
    }
  };

  const handleRemoveMember = async (memberId: string) => {
    if (!currentWorkspace?.id) return;
    if (!confirm('Yakin ingin mengeluarkan anggota ini?')) return;
    try {
      await removeWorkspaceMember(currentWorkspace.id, memberId);
      setMembers(members.filter(m => m.id !== memberId));
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to remove');
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
      if (session?.user) {
        setName(session.user.name || '');
        setImage(session.user.image || '');
      }
    }, 0);
    return () => clearTimeout(timer);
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

      {/* ─── Workspace Members ─── */}
      {currentWorkspace && (
        <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm">
          <h2 className="text-base font-bold text-foreground mb-4">Anggota Workspace: {currentWorkspace.name}</h2>
          
          {inviteLink && (
            <div className="mb-6 p-4 rounded-lg bg-brand/10 border border-brand/30">
              <p className="text-sm font-medium text-brand mb-2">Link Undangan Berhasil Dibuat:</p>
              <div className="flex gap-2">
                <input type="text" readOnly value={inviteLink} className="flex-1 rounded border border-brand/20 bg-surface p-2 text-xs font-mono text-ink" />
                <button onClick={() => { navigator.clipboard.writeText(inviteLink); alert('Tersalin!'); }} className="px-3 py-1 bg-brand text-white text-xs font-medium rounded hover:bg-brand/90">Copy</button>
              </div>
              <p className="text-xs text-brand/80 mt-2">Kirim link ini ke anggota keluarga. Link berlaku 7 hari.</p>
            </div>
          )}

          {loadingMembers ? (
            <div className="text-sm text-ink-muted">Memuat anggota...</div>
          ) : (
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm">
                <thead className="bg-surface border-b border-card-border">
                  <tr>
                    <th className="text-left px-4 py-2 font-medium text-ink-muted">Nama</th>
                    <th className="text-left px-4 py-2 font-medium text-ink-muted">Email</th>
                    <th className="text-left px-4 py-2 font-medium text-ink-muted">Role</th>
                    <th className="text-right px-4 py-2 font-medium text-ink-muted">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => (
                    <tr key={m.id} className="border-b border-card-border/50 last:border-0">
                      <td className="px-4 py-2 text-ink">{m.name || '—'}</td>
                      <td className="px-4 py-2 text-ink-muted">{m.email}</td>
                      <td className="px-4 py-2">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-surface border border-card-border capitalize">
                          {m.role}
                        </span>
                      </td>
                      <td className="px-4 py-2 text-right">
                        {m.role !== 'owner' && (
                          <button onClick={() => handleRemoveMember(m.id)} className="text-xs text-semantic-expense hover:underline">
                            Keluarkan
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="bg-surface/50 p-4 rounded-lg border border-card-border">
            <h3 className="text-sm font-medium text-foreground mb-3">Undang Anggota Baru</h3>
            <form onSubmit={handleInvite} className="flex flex-col md:flex-row gap-3 items-end">
              <div className="flex-1 w-full">
                <label className="block text-xs font-medium text-ink-muted mb-1">Email</label>
                <input type="email" value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} placeholder="email@keluarga.com" required className="w-full rounded border border-card-border p-2 text-sm bg-card text-ink focus:ring-brand" />
              </div>
              <div className="w-full md:w-32">
                <label className="block text-xs font-medium text-ink-muted mb-1">Role</label>
                <select value={inviteRole} onChange={e => setInviteRole(e.target.value)} className="w-full rounded border border-card-border p-2 text-sm bg-card text-ink focus:ring-brand">
                  <option value="member">Member</option>
                  <option value="admin">Admin</option>
                  <option value="viewer">Viewer</option>
                </select>
              </div>
              <button type="submit" disabled={inviting} className="w-full md:w-auto px-4 py-2 rounded bg-brand text-white text-sm font-medium hover:bg-brand/90 disabled:opacity-50">
                {inviting ? 'Memproses...' : 'Undang'}
              </button>
            </form>
          </div>
        </div>
      )}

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
