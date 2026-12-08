'use client';

import { useEffect, useState } from 'react';
import { adminFetchAudit, type AdminAuditRow } from '@/lib/adminApi';

const PAGE_SIZE = 50;

export default function AdminAuditPage() {
  const [rows, setRows] = useState<AdminAuditRow[]>([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [actionFilter, setActionFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await adminFetchAudit({
          limit: PAGE_SIZE,
          offset,
          action: actionFilter || undefined,
        });
        if (cancelled) return;
        setRows(res.data);
        setTotal(res.pagination.total);
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Failed to load');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [offset, actionFilter]);

  return (
    <div className="max-w-6xl">
      <h1 className="text-2xl font-bold text-ink mb-6">Audit Log</h1>

      <div className="flex gap-3 mb-4">
        <select
          value={actionFilter}
          onChange={(e) => {
            setActionFilter(e.target.value);
            setOffset(0);
          }}
          className="px-3 py-2 rounded-lg border border-card-border bg-card text-sm text-ink"
        >
          <option value="">All actions</option>
          <option value="user.suspend">user.suspend</option>
          <option value="user.unsuspend">user.unsuspend</option>
          <option value="user.promote">user.promote</option>
          <option value="user.demote">user.demote</option>
        </select>
      </div>

      {error && <div className="text-red-500 text-sm mb-4">Error: {error}</div>}

      <div className="rounded-lg border border-card-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface">
            <tr>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">When</th>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Actor</th>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Action</th>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Target</th>
              <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">State</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-card-border">
                <td className="px-4 py-2 text-ink-muted text-xs">
                  {new Date(row.created_at).toLocaleString()}
                </td>
                <td className="px-4 py-2 text-ink text-xs">{row.actor_email || '—'}</td>
                <td className="px-4 py-2">
                  <code className="text-xs bg-surface px-1.5 py-0.5 rounded">{row.action}</code>
                </td>
                <td className="px-4 py-2 text-ink-muted text-xs">
                  {row.target_type}/{row.target_id?.slice(0, 8) || '—'}
                </td>
                <td className="px-4 py-2 text-ink-muted text-xs font-mono max-w-md truncate">
                  {JSON.stringify(row.before_state)} → {JSON.stringify(row.after_state)}
                </td>
              </tr>
            ))}
            {rows.length === 0 && !loading && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-ink-muted">
                  No audit rows
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-4 text-sm text-ink-muted">
        <div>
          Showing {rows.length} of {total}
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
