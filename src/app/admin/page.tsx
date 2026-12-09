'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  adminFetchUsers,
  adminFetchAudit,
  adminFetchHealthDeep,
  adminFetchSentryErrors,
  type AdminAuditRow,
  type HealthDeepResponse,
  type SentryError,
} from '@/lib/adminApi';

interface Stats {
  total: number;
  admins: number;
  suspended: number;
}

function StatusBadge({ status }: { status: 'healthy' | 'degraded' | 'checking' }) {
  const cls =
    status === 'healthy'
      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
      : status === 'degraded'
        ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
        : 'bg-zinc-500/15 text-zinc-400 border-zinc-500/30';
  const dot =
    status === 'healthy' ? 'bg-emerald-400' : status === 'degraded' ? 'bg-amber-400' : 'bg-zinc-400';
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-xs ${cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {status}
    </span>
  );
}

function MetricCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: 'ok' | 'warn' | 'fail';
}) {
  const color =
    accent === 'fail' ? 'text-red-400' : accent === 'warn' ? 'text-amber-400' : 'text-ink';
  return (
    <div className="p-4 rounded-lg border border-card-border bg-card">
      <div className="text-xs text-ink-muted uppercase tracking-wider mb-1">{label}</div>
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
      {sub && <div className="text-xs text-ink-muted mt-1">{sub}</div>}
    </div>
  );
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats>({ total: 0, admins: 0, suspended: 0 });
  const [recentAudit, setRecentAudit] = useState<AdminAuditRow[]>([]);
  const [health, setHealth] = useState<HealthDeepResponse | null>(null);
  const [errors, setErrors] = useState<SentryError[] | null>(null);
  const [errorsMeta, setErrorsMeta] = useState<{ projects: string[]; partialFailures: Array<{ project: string; error: string }> } | null>(null);
  const [healthErr, setHealthErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);

  const loadHealth = useCallback(async () => {
    try {
      const h = await adminFetchHealthDeep();
      setHealth(h);
      setHealthErr(null);
    } catch (err) {
      setHealthErr(err instanceof Error ? err.message : 'health fetch failed');
    }
    try {
      const e = await adminFetchSentryErrors(10);
      setErrors(e.errors);
      setErrorsMeta({ projects: e.meta.projects, partialFailures: e.meta.partialFailures });
    } catch {
      setErrors([]);
      setErrorsMeta(null);
    }
    setLastRefresh(new Date());
  }, []);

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

    loadHealth();
    const interval = setInterval(loadHealth, 30000);
    return () => clearInterval(interval);
  }, [loadHealth]);

  if (loading) return <div className="text-ink-muted">Loading dashboard...</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-ink">Admin Dashboard</h1>
        <div className="flex items-center gap-3 text-xs text-ink-muted">
          {lastRefresh && <span>Refreshed {lastRefresh.toLocaleTimeString()}</span>}
          <button
            onClick={loadHealth}
            className="px-3 py-1 rounded border border-card-border hover:bg-surface"
          >
            Refresh health
          </button>
        </div>
      </div>

      {/* ── System Health ── */}
      <section className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <h2 className="text-lg font-semibold text-ink">System Health</h2>
          <StatusBadge status={healthErr ? 'degraded' : health?.status ?? 'checking'} />
        </div>

        {healthErr && (
          <div className="mb-3 p-3 rounded border border-red-500/30 bg-red-500/10 text-red-400 text-sm">
            {healthErr}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            label="DB Latency (p50 / p95)"
            value={health ? `${health.db.p50Ms}ms / ${health.db.p95Ms}ms` : '—'}
            sub={health ? `${health.db.samples} samples · ${health.db.connectionCount ?? '?'} active conn` : undefined}
            accent={health ? (health.db.status === 'ok' ? 'ok' : 'fail') : undefined}
          />
          <MetricCard
            label="Redis"
            value={health ? `${health.redis.latencyMs}ms` : '—'}
            sub={health?.redis.status === 'ok' ? 'PING ok' : health ? 'PING failed' : undefined}
            accent={health ? (health.redis.status === 'ok' ? 'ok' : 'fail') : undefined}
          />
          <MetricCard
            label="Process Memory"
            value={health ? `${health.process.memoryMB.rss} MB` : '—'}
            sub={health ? `heap ${health.process.memoryMB.heapUsed}/${health.process.memoryMB.heapTotal} MB` : undefined}
          />
          <MetricCard
            label="Uptime / Deploy"
            value={
              health
                ? `${Math.floor(health.process.uptimeSec / 60)}m ${health.process.uptimeSec % 60}s`
                : '—'
            }
            sub={health ? `${health.deployment.environment} · ${health.deployment.commitSha ?? 'dev'}` : undefined}
          />
        </div>
      </section>

      {/* ── User Counts ── */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-ink mb-3">Users</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <MetricCard label="Total Users" value={String(stats.total)} />
          <MetricCard label="Admins" value={String(stats.admins)} accent="ok" />
          <MetricCard
            label="Suspended"
            value={String(stats.suspended)}
            accent={stats.suspended > 0 ? 'warn' : undefined}
          />
        </div>
      </section>

      {/* ── Sentry Errors (24h) ── */}
      <section className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <h2 className="text-lg font-semibold text-ink">Recent Errors (24h)</h2>
          {errors !== null && (
            <span className={`inline-flex items-center px-2 py-0.5 rounded-md border text-xs ${errors.length === 0 ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' : 'bg-red-500/15 text-red-400 border-red-500/30'}`}>
              {errors.length === 0 ? 'no errors' : `${errors.length} unresolved`}
            </span>
          )}
        </div>

        {errorsMeta && errorsMeta.partialFailures.length > 0 && (
          <div className="mb-3 p-3 rounded border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs">
            Partial failure fetching: {errorsMeta.partialFailures.map(f => f.project).join(', ')}.
            Check SENTRY_AUTH_TOKEN scope (event:read, project:read, org:read).
          </div>
        )}

        {errors === null && <div className="text-sm text-ink-muted">Loading errors…</div>}

        {errors !== null && errors.length > 0 && (
          <div className="rounded-lg border border-card-border bg-card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-surface">
                <tr>
                  <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Last Seen</th>
                  <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Level</th>
                  <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Title</th>
                  <th className="text-left px-4 py-2 text-xs text-ink-muted font-medium">Project</th>
                  <th className="text-right px-4 py-2 text-xs text-ink-muted font-medium">Events</th>
                </tr>
              </thead>
              <tbody>
                {errors.map((err) => (
                  <tr key={err.id} className="border-t border-card-border">
                    <td className="px-4 py-2 text-ink-muted text-xs">
                      {err.lastSeen ? new Date(err.lastSeen).toLocaleString() : '—'}
                    </td>
                    <td className="px-4 py-2">
                      <span className={`text-xs px-1.5 py-0.5 rounded ${err.level === 'error' ? 'bg-red-500/15 text-red-400' : err.level === 'warning' ? 'bg-amber-500/15 text-amber-400' : 'bg-zinc-500/15 text-zinc-400'}`}>
                        {err.level}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-ink text-xs max-w-md truncate">
                      <a href={err.permalink} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        {err.title}
                      </a>
                    </td>
                    <td className="px-4 py-2 text-ink-muted text-xs">{err.project}</td>
                    <td className="px-4 py-2 text-right text-ink text-xs font-medium">{err.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {errors !== null && errors.length === 0 && (
          <div className="rounded-lg border border-card-border bg-card p-6 text-center text-sm text-ink-muted">
            No unresolved errors in the last 24h. 🎉
          </div>
        )}
      </section>

      {/* ── Recent Activity ── */}
      <section>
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
                    <code className="text-xs text-ink bg-card-border/40 px-1.5 py-0.5 rounded font-mono">{row.action}</code>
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
      </section>
    </div>
  );
}
