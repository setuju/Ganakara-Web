'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  adminFetchUsers,
  adminPatchUser,
  type AdminUser,
  type AdminUserAction,
} from '@/lib/adminApi';

const PAGE_SIZE = 20;
type TriState = '' | 'true' | 'false';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [search, setSearch] = useState('');
  const [isAdminFilter, setIsAdminFilter] = useState<TriState>('');
  const [suspendedFilter, setSuspendedFilter] = useState<TriState>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminFetchUsers({
        limit: PAGE_SIZE,
        offset,
        search: search || undefined,
        is_admin: isAdminFilter || undefined,
        suspended: suspendedFilter || undefined,
      });
      setUsers(res.data);
      setTotal(res.pagination.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, [offset, search, isAdminFilter, suspendedFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      load();
    }, 0);
    return () => clearTimeout(timer);
  }, [load]);

  const handleAction = async (userId: string, action: AdminUserAction) => {
    if (action === 'demote' || action === 'suspend') {
      if (!confirm(`Are you sure you want to ${action} this user?`)) return;
    }
    setBusy(userId);
    try {
      await adminPatchUser(userId, action);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Action failed');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="max-w-6xl">
      <h1 className="text-2xl font-bold text-ink mb-6">Users</h1>

      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          placeholder="Search email or name..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setOffset(0);
          }}
          className="px-3 py-2 rounded-lg border border-card-border bg-card text-sm text-ink w-64"
        />
        <select
          value={isAdminFilter}
          onChange={(e) => {
            setIsAdminFilter(e.target.value as TriState);
            setOffset(0);
          }}
          className="px-3 py-2 rounded-lg border border-card-border bg-card text-sm text-ink"
        >
          <option value="">All roles</option>
          <option value="true">Admin only</option>
          <option value="false">Non-admin only</option>
        </select>
        <select
          value={suspendedFilter}
          onChange={(e) => {
            setSuspendedFilter(e.target.value as TriState);
            setOffset(0);
          }}
          className="px-3 py-2 rounded-lg border border-card-border bg-card text-sm text-ink"
        >
          <option value="">All status</option>
          <option value="false">Active only</option>
          <option value="true">Suspended only</option>
        </select>
      </div>

      {error && <div className="text-red-500 text-sm mb-4">Error: {error}</div>}

      <div className="rounded-lg border border-card-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface">
            <tr>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Email</th>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Name</th>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Status</th>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Created</th>
              <th className="text-right px-4 py-2 text-xs text-ink-muted font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-card-border">
                <td className="px-4 py-2 text-ink">{u.email}</td>
                <td className="px-4 py-2 text-ink-muted">{u.name || '—'}</td>
                <td className="px-4 py-2">
                  <div className="flex gap-1">
                    {u.is_admin && (
                      <span className="text-xs bg-brand/10 text-brand px-2 py-0.5 rounded">
                        admin
                      </span>
                    )}
                    {u.suspended_at && (
                      <span className="text-xs bg-red-500/10 text-red-500 px-2 py-0.5 rounded">
                        suspended
                      </span>
                    )}
                    {!u.is_admin && !u.suspended_at && (
                      <span className="text-xs text-ink-muted">active</span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-2 text-ink-muted text-xs">
                  {new Date(u.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-2 text-right">
                  <div className="flex gap-1 justify-end">
                    {u.is_admin ? (
                      <button
                        onClick={() => handleAction(u.id, 'demote')}
                        disabled={busy === u.id}
                        className="text-xs px-2 py-1 rounded border border-card-border hover:bg-surface disabled:opacity-50"
                      >
                        Demote
                      </button>
                    ) : (
                      <button
                        onClick={() => handleAction(u.id, 'promote')}
                        disabled={busy === u.id}
                        className="text-xs px-2 py-1 rounded border border-card-border hover:bg-surface disabled:opacity-50"
                      >
                        Promote
                      </button>
                    )}
                    {u.suspended_at ? (
                      <button
                        onClick={() => handleAction(u.id, 'unsuspend')}
                        disabled={busy === u.id}
                        className="text-xs px-2 py-1 rounded border border-card-border hover:bg-surface disabled:opacity-50"
                      >
                        Unsuspend
                      </button>
                    ) : (
                      <button
                        onClick={() => handleAction(u.id, 'suspend')}
                        disabled={busy === u.id}
                        className="text-xs px-2 py-1 rounded border border-red-500/50 text-red-500 hover:bg-red-500/10 disabled:opacity-50"
                      >
                        Suspend
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {users.length === 0 && !loading && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-ink-muted">
                  No users match filters
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-4 text-sm text-ink-muted">
        <div>
          Showing {users.length} of {total}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setOffset(Math.max(0, offset - PAGE_SIZE))}
            disabled={offset === 0}
            className="px-3 py-1 rounded border border-card-border hover:bg-surface disabled:opacity-50"
          >
            Prev
          </button>
          <button
            onClick={() => setOffset(offset + PAGE_SIZE)}
            disabled={offset + PAGE_SIZE >= total}
            className="px-3 py-1 rounded border border-card-border hover:bg-surface disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
