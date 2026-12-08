import { getSession } from 'next-auth/react';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === 'production'
    ? 'https://ganakara-api.onrender.com'
    : 'http://localhost:3001');

const MOCK_USER_ID = '11111111-1111-1111-1111-111111111111';

async function getAdminHeaders(): Promise<Record<string, string>> {
  const session = await getSession();
  const userId = session?.user?.id || MOCK_USER_ID;
  return {
    'Content-Type': 'application/json',
    'x-user-id': String(userId),
  };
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
