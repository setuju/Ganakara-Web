'use client';

import { useEffect, useState } from 'react';
import { adminFetchUsers, adminFetchAudit, type AdminAuditRow } from '@/lib/adminApi';

interface Stats {
  total: number;
  admins: number;
  suspended: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats>({ total: 0, admins: 0, suspended: 0 });
  const [recentAudit, setRecentAudit] = useState<AdminAuditRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [all, admins, suspended, audit] = await Promise.all([
          adminFetchUsers({ limit: 1 }),
          adminFetchUsers({ limit: 1, is_admin: 'true' }),
          adminFetchUsers({ limit: 1, suspended: 'true' }),
          adminFetchAudit({ limit: 10 }),
        ]);
        setStats({
          total: all.pagination.total,
          admins: admins.pagination.total,
          suspended: suspended.pagination.total,
        });
        setRecentAudit(audit.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="text-ink-muted">Loading dashboard...</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  return (
    <div className="max-w-5xl">
      <h1 className="text-2xl font-bold text-ink mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="p-4 rounded-lg border border-card-border bg-card">
          <div className="text-xs text-ink-muted uppercase tracking-wider mb-1">Total Users</div>
          <div className="text-3xl font-bold text-ink">{stats.total}</div>
        </div>
        <div className="p-4 rounded-lg border border-card-border bg-card">
          <div className="text-xs text-ink-muted uppercase tracking-wider mb-1">Admins</div>
          <div className="text-3xl font-bold text-brand">{stats.admins}</div>
        </div>
        <div className="p-4 rounded-lg border border-card-border bg-card">
          <div className="text-xs text-ink-muted uppercase tracking-wider mb-1">Suspended</div>
          <div className="text-3xl font-bold text-red-500">{stats.suspended}</div>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-ink mb-3">Recent Activity</h2>
      <div className="rounded-lg border border-card-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface">
            <tr>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">When</th>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Actor</th>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Action</th>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Target</th>
            </tr>
          </thead>
          <tbody>
            {recentAudit.map((row) => (
              <tr key={row.id} className="border-t border-card-border">
                <td className="px-4 py-2 text-ink-muted">
                  {new Date(row.created_at).toLocaleString()}
                </td>
                <td className="px-4 py-2 text-ink text-xs">
                  {row.actor_email || row.actor_user_id || '—'}
                </td>
                <td className="px-4 py-2">
                  <code className="text-xs bg-surface px-1.5 py-0.5 rounded">{row.action}</code>
                </td>
                <td className="px-4 py-2 text-ink-muted text-xs">{row.target_id || '—'}</td>
              </tr>
            ))}
            {recentAudit.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-ink-muted">
                  No actions yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
