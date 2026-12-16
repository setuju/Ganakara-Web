'use client';

import { useEffect, useState } from 'react';
import { adminFetchFeatureFlags, adminToggleFeatureFlag, adminCreateFeatureFlag, type FeatureFlag } from '@/lib/adminApi';

export function FeatureFlagsSection() {
  const [flags, setFlags] = useState<FeatureFlag[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminFetchFeatureFlags();
      setFlags(res.flags);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load flags');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      load();
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleToggle = async (key: string, current: boolean) => {
    setBusyKey(key);
    try {
      await adminToggleFeatureFlag(key, !current);
      await load(); // refresh list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Toggle failed');
    } finally {
      setBusyKey(null);
    }
  };

  const handleAdd = async () => {
    const key = window.prompt('Enter new flag key (lowercase, underscores):');
    if (!key || !/^[a-z0-9_]+$/.test(key)) {
      if (key) alert('Invalid format. Use lowercase letters, numbers, underscores.');
      return;
    }
    const desc = window.prompt('Enter description (optional):');
    
    setBusyKey('__new__');
    try {
      await adminCreateFeatureFlag(key, desc || null, false);
      await load();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Create failed');
    } finally {
      setBusyKey(null);
    }
  };

  if (loading && flags.length === 0) return <div className="text-sm text-ink-muted">Loading flags…</div>;

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-ink">Feature Flags</h2>
        <button
          onClick={handleAdd}
          disabled={busyKey === '__new__'}
          className="px-3 py-1 text-xs rounded border border-card-border hover:bg-surface disabled:opacity-50"
        >
          + Add Flag
        </button>
      </div>

      {error && (
        <div className="mb-3 p-3 rounded border border-red-500/30 bg-red-500/10 text-red-400 text-sm">
          {error}
        </div>
      )}

      <div className="rounded-lg border border-card-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface">
            <tr>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Key</th>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Description</th>
              <th className="text-right px-4 py-2 text-xs text-ink-muted font-medium">Default Status</th>
            </tr>
          </thead>
          <tbody>
            {flags.map((f) => (
              <tr key={f.key} className="border-t border-card-border">
                <td className="px-4 py-2 text-ink font-mono text-xs">{f.key}</td>
                <td className="px-4 py-2 text-ink-muted text-xs">{f.description || '—'}</td>
                <td className="px-4 py-2 text-right">
                  <button
                    onClick={() => handleToggle(f.key, f.default_enabled)}
                    disabled={busyKey === f.key}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                      f.default_enabled ? 'bg-emerald-500' : 'bg-zinc-600'
                    } ${busyKey === f.key ? 'opacity-50' : ''}`}
                  >
                    <span
                      className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                        f.default_enabled ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </td>
              </tr>
            ))}
            {flags.length === 0 && !loading && (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-ink-muted">
                  No feature flags defined yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
