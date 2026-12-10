import { getHeaders } from './api';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === 'production'
    ? 'https://ganakara-api.onrender.com'
    : 'http://localhost:3001');

async function getAdminHeaders(): Promise<Record<string, string>> {
  // Reuse shared getHeaders from api.ts — includes x-user-id + x-user-signature
  // (P0-5 strict mode) + x-workspace-id if set.
  return getHeaders();
}

async function parseError(res: Response): Promise<string> {
  let body: { error?: string } = {};
  try {
    body = await res.json();
  } catch {
    // non-JSON response
  }
  return body.error || `HTTP ${res.status}`;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  is_admin: boolean;
  suspended_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdminUsersListParams {
  limit?: number;
  offset?: number;
  search?: string;
  is_admin?: 'true' | 'false';
  suspended?: 'true' | 'false';
}

export interface AdminUsersListResponse {
  data: AdminUser[];
  pagination: { total: number; limit: number; offset: number };
}

export async function adminFetchUsers(
  params: AdminUsersListParams = {}
): Promise<AdminUsersListResponse> {
  const qs = new URLSearchParams();
  if (params.limit != null) qs.set('limit', String(params.limit));
  if (params.offset != null) qs.set('offset', String(params.offset));
  if (params.search) qs.set('search', params.search);
  if (params.is_admin) qs.set('is_admin', params.is_admin);
  if (params.suspended) qs.set('suspended', params.suspended);
  const res = await fetch(`${API_URL}/admin/users?${qs.toString()}`, {
    headers: await getAdminHeaders(),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export interface AdminUserDetailResponse {
  user: AdminUser;
  workspaces: Array<{
    id: string;
    name: string;
    type: string;
    role: string;
    joined_at: string;
  }>;
}

export async function adminFetchUser(id: string): Promise<AdminUserDetailResponse> {
  const res = await fetch(`${API_URL}/admin/users/${id}`, {
    headers: await getAdminHeaders(),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export type AdminUserAction = 'suspend' | 'unsuspend' | 'promote' | 'demote';

export async function adminPatchUser(
  id: string,
  action: AdminUserAction,
  reason?: string
): Promise<AdminUser> {
  const res = await fetch(`${API_URL}/admin/users/${id}`, {
    method: 'PATCH',
    headers: await getAdminHeaders(),
    body: JSON.stringify({ action, reason }),
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export interface AdminAuditRow {
  id: string;
  actor_user_id: string | null;
  actor_email: string | null;
  target_type: string;
  target_id: string | null;
  action: string;
  before_state: Record<string, unknown> | null;
  after_state: Record<string, unknown> | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface AdminAuditListParams {
  limit?: number;
  offset?: number;
  action?: string;
  target_id?: string;
  actor_id?: string;
}

export interface AdminAuditListResponse {
  data: AdminAuditRow[];
  pagination: { total: number; limit: number; offset: number };
}

export async function adminFetchAudit(
  params: AdminAuditListParams = {}
): Promise<AdminAuditListResponse> {
  const qs = new URLSearchParams();
  if (params.limit != null) qs.set('limit', String(params.limit));
  if (params.offset != null) qs.set('offset', String(params.offset));
  if (params.action) qs.set('action', params.action);
  if (params.target_id) qs.set('target_id', params.target_id);
  if (params.actor_id) qs.set('actor_id', params.actor_id);
  const res = await fetch(`${API_URL}/admin/audit?${qs.toString()}`, {
    headers: await getAdminHeaders(),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}


// ─── Deep Health (Sesi 11 Phase B) ────────────────────────────────

export interface HealthDeepDb {
  status: 'ok' | 'fail';
  p50Ms: number;
  p95Ms: number;
  minMs: number;
  maxMs: number;
  samples: number;
  connectionCount: number | null;
  error?: string;
}

export interface HealthDeepRedis {
  status: 'ok' | 'fail';
  latencyMs: number;
  error?: string;
}

export interface HealthDeepProcess {
  uptimeSec: number;
  nodeVersion: string;
  memoryMB: {
    rss: number;
    heapTotal: number;
    heapUsed: number;
    external: number;
  };
}

export interface HealthDeepDeployment {
  environment: string;
  commitSha: string | null;
  serviceName: string | null;
}

export interface HealthDeepResponse {
  status: 'healthy' | 'degraded';
  ts: string;
  db: HealthDeepDb;
  redis: HealthDeepRedis;
  process: HealthDeepProcess;
  deployment: HealthDeepDeployment;
}

export async function adminFetchHealthDeep(): Promise<HealthDeepResponse> {
  const res = await fetch(`${API_URL}/admin/health/deep`, {
    headers: await getAdminHeaders(),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}


// ─── Sentry Errors (Sesi 11 Phase B) ────────────────────────────────

export interface SentryError {
  id: string;
  shortId: string;
  title: string;
  culprit: string;
  count: number;
  userCount: number;
  level: string;
  status: string;
  lastSeen: string;
  firstSeen: string;
  permalink: string;
  project: string;
}

export interface SentryErrorsResponse {
  errors: SentryError[];
  meta: {
    projects: string[];
    fetchedAt: string;
    partialFailures: Array<{ project: string; error: string }>;
  };
}

export async function adminFetchSentryErrors(limit = 10): Promise<SentryErrorsResponse> {
  const res = await fetch(`${API_URL}/admin/sentry/errors?limit=${limit}`, {
    headers: await getAdminHeaders(),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}


// ─── Service Status (Sesi 11 Phase B) ────────────────────────────────

export interface ServicePing {
  name: string;
  configured: boolean;
  status: 'ok' | 'degraded' | 'fail' | 'not_configured';
  latencyMs?: number;
  model?: string;
  error?: string;
  meta?: Record<string, unknown>;
}

export interface ServicesStatusResponse {
  ts: string;
  services: {
    ai_openrouter: ServicePing;
    ai_gemini: ServicePing;
    sentry: ServicePing;
  };
  future: {
    render: { configured: boolean; note: string };
    vercel: { configured: boolean; note: string };
    github: { configured: boolean; note: string };
  };
}

export async function adminFetchServices(): Promise<ServicesStatusResponse> {
  const res = await fetch(`${API_URL}/admin/services`, {
    headers: await getAdminHeaders(),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}


// ─── Deploy Status (Sesi 11 Phase B) ────────────────────────────────

export interface DeployStatusEntry {
  name: string;
  configured: boolean;
  status: 'ok' | 'degraded' | 'fail' | 'not_configured' | 'building';
  error?: string;
  meta?: Record<string, unknown>;
}

export interface DeployStatusResponse {
  ts: string;
  deploy: {
    render: DeployStatusEntry;
    vercel: DeployStatusEntry;
    github: DeployStatusEntry;
  };
}

export async function adminFetchDeployStatus(): Promise<DeployStatusResponse> {
  const res = await fetch(`${API_URL}/admin/deploy-status`, {
    headers: await getAdminHeaders(),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}


// ─── Feature Flags (Sesi 12) ────────────────────────────────────────

export interface FeatureFlag {
  key: string;
  description: string | null;
  default_enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface FeatureFlagListResponse {
  flags: FeatureFlag[];
  overrides: Array<{
    id: string;
    flag_key: string;
    scope_type: 'user' | 'workspace';
    scope_id: string;
    enabled: boolean;
    created_at: string;
  }>;
}

export async function adminFetchFeatureFlags(): Promise<FeatureFlagListResponse> {
  const res = await fetch(`${API_URL}/admin/feature-flags`, {
    headers: await getAdminHeaders(),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function adminToggleFeatureFlag(key: string, default_enabled: boolean): Promise<FeatureFlag> {
  const res = await fetch(`${API_URL}/admin/feature-flags/${encodeURIComponent(key)}`, {
    method: 'PATCH',
    headers: await getAdminHeaders(),
    body: JSON.stringify({ default_enabled }),
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function adminCreateFeatureFlag(key: string, description: string | null, default_enabled: boolean): Promise<FeatureFlag> {
  const res = await fetch(`${API_URL}/admin/feature-flags`, {
    method: 'POST',
    headers: await getAdminHeaders(),
    body: JSON.stringify({ key, description, default_enabled }),
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}
