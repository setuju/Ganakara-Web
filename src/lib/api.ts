import { getSession } from 'next-auth/react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === 'production' ? 'https://ganakara-api.onrender.com' : 'http://localhost:3001');
const MOCK_USER_ID = '11111111-1111-1111-1111-111111111111'; // Fallback demo

async function handleErr(res: Response, msg: string) { if (!res.ok) { const j = await res.json().catch(()=>({})); throw new Error(j.error || msg); } }
interface CachedSignature {
  userId: string;
  signature: string;
  timestamp: number;
  expiresAt: number;
}

let cachedSig: CachedSignature | null = null;

async function fetchSignature(userId: string): Promise<CachedSignature | null> {
  try {
    const res = await fetch('/api/auth/sign', { cache: 'no-store' });
    if (!res.ok) return null;
    const data = (await res.json()) as CachedSignature;
    if (!data.signature || !data.timestamp) return null;
    if (data.userId !== userId) return null;
    return data;
  } catch {
    return null;
  }
}

export async function getHeaders(): Promise<Record<string, string>> {
  const session = await getSession();
  const userId = session?.user?.id || MOCK_USER_ID;

  const currentUserId = String(userId);
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'x-user-id': currentUserId,
  };

  if (typeof window !== 'undefined') {
    // Sesi 13 Fix: Cegah kebocoran workspace ID antar user di browser yang sama.
    // Jika user yang login sekarang berbeda dengan user terakhir, hapus ID lama.
    const lastUserId = localStorage.getItem('ganakara-last-user-id');
    if (lastUserId && lastUserId !== currentUserId) {
      localStorage.removeItem('ganakara-workspace-id');
    }
    localStorage.setItem('ganakara-last-user-id', currentUserId);

    const workspaceId = localStorage.getItem('ganakara-workspace-id');
    if (workspaceId) headers['x-workspace-id'] = workspaceId;
  }

  // HMAC signature (Sesi 10, P0-5). If signing endpoint not configured
  // (no secret on server), fetchSignature returns null → skip headers,
  // API tolerates (backward compat / dev mode).
  try {
    const now = Date.now();
    if (!cachedSig || cachedSig.expiresAt < now || cachedSig.userId !== String(userId)) {
      cachedSig = await fetchSignature(String(userId));
    }
    if (cachedSig) {
      headers['x-user-signature'] = cachedSig.signature;
      headers['x-user-timestamp'] = String(cachedSig.timestamp);
    }
  } catch {
    // ignore signature errors — server will decide
  }

  return headers;
}

export async function fetchTransactions(limit = 10000) {
  const res = await fetch(`${API_URL}/transactions?limit=${limit}`, {
    headers: await getHeaders(),
    cache: 'no-store'
  });
  if (!res.ok) throw new Error('Failed to fetch transactions');
  const json = await res.json();
  return json.data;
}

export async function createTransaction(data: { amount: number, type: 'income'|'expense', category: string, rawText?: string, source: string }) {
  const res = await fetch(`${API_URL}/transactions`, {
    method: 'POST',
    headers: await getHeaders(),
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to create transaction');
  return res.json();
}

export async function updateTransaction(id: string, data: { amount?: number, type?: string, category?: string, rawText?: string }) {
  const res = await fetch(`${API_URL}/transactions/${id}`, {
    method: 'PUT',
    headers: await getHeaders(),
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to update transaction');
  return res.json();
}

export async function deleteTransaction(id: string) {
  const res = await fetch(`${API_URL}/transactions/${id}`, {
    method: 'DELETE',
    headers: await getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete transaction');
  return res.json();
}

export interface ParsedTransaction {
  amount: number;
  type: 'income' | 'expense';
  category: string;
  occurredAt: string;
  rawText: string;
  source: string;
}

export async function parseTransactions(text: string): Promise<ParsedTransaction[]> {
  const res = await fetch(`${API_URL}/transactions/parse`, {
    method: 'POST',
    headers: await getHeaders(),
    body: JSON.stringify({ text }),
  });
  if (res.status === 422) return [];
  if (!res.ok) throw new Error(`Failed to parse transactions (${res.status})`);
  const json = await res.json();
  const parsed = json?.parsed;
  if (!Array.isArray(parsed)) return [];

  type RawParseResult = { ok: boolean; tx?: ParsedTransaction };
  return (parsed as RawParseResult[])
    .filter((r) => r.ok === true && r.tx !== undefined)
    .map((r) => r.tx as ParsedTransaction)
    .filter((tx) => tx.amount > 0 && (tx.type === 'income' || tx.type === 'expense'));
}

// --- AI Assistant ---

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function chatWithAssistant(messages: ChatMessage[]): Promise<string> {
  const res = await fetch(`${API_URL}/assistant/chat`, {
    method: 'POST',
    headers: await getHeaders(),
    body: JSON.stringify({ messages }),
  });
  
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || 'Gagal menghubungi Asisten AI');
  }
  
  const json = await res.json();
  
  // Sesuaikan dengan format balasan backend (OpenAI format atau custom)
  // Asumsi backend mengembalikan { choices: [{ message: { content: "..." } }] } atau { content: "..." }
  return json.reply || json.choices?.[0]?.message?.content || json.content || json.message || 'Maaf, saya tidak bisa memproses itu.';
}

// --- Receipt OCR ---
export async function sendReceipt(imageBase64: string, mimeType: string): Promise<string> {
  const res = await fetch(`${API_URL}/receipts/ocr`, {
    method: 'POST',
    headers: await getHeaders(),
    body: JSON.stringify({ image: imageBase64, mimeType }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const reason = errorData.reason || errorData.message || errorData.error || `HTTP ${res.status}`;
    throw new Error(reason);
  }

  const json = await res.json();
  
  // Backend mengembalikan field 'extractedText'
  if (json.extractedText) return json.extractedText;
  
  // Fallback untuk jaga-jaga
  return json.text || json.rawText || json.description || '';
}


export interface CreateBudgetInput {
  name: string;
  targetAmount: number;
  timeframeValue: number;
  timeframeUnit: string;
  syncWithLedger: boolean;
}

export interface CreateDebtInput {
  downPayment?: number;
  adminFee?: number;
  tenorValue?: number;
  tenorUnit?: string;
  type: 'receivable' | 'liability';
  counterparty: string;
  principal: number;
  interestRate: number;
  startDate: string;
  dueDate?: string;
  syncWithLedger: boolean;
}

// --- Budgets ---
export async function fetchBudgets() {
  const res = await fetch(`${API_URL}/budgets`, { headers: await getHeaders(), cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch budgets');
  const json = await res.json();
  return json.data;
}

export async function createBudget(data: CreateBudgetInput) {
  const res = await fetch(`${API_URL}/budgets`, { method: 'POST', headers: await getHeaders(), body: JSON.stringify(data) });
  if (!res.ok) throw new Error('Failed to create budget');
  return res.json();
}

export async function deleteBudget(id: string) {
  const res = await fetch(`${API_URL}/budgets/${id}`, { method: 'DELETE', headers: await getHeaders(), body: JSON.stringify({}) });
  await handleErr(res, 'Failed to delete budget');
  return res.json();
}

// --- Debts ---
export async function fetchDebts() {
  const res = await fetch(`${API_URL}/debts`, { headers: await getHeaders(), cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch debts');
  const json = await res.json();
  return json.data;
}

export async function createDebt(data: CreateDebtInput) {
  const res = await fetch(`${API_URL}/debts`, { method: 'POST', headers: await getHeaders(), body: JSON.stringify(data) });
  if (!res.ok) throw new Error('Failed to create debt');
  return res.json();
}

export async function payDebt(id: string) {
  const res = await fetch(`${API_URL}/debts/${id}/status`, { method: 'PUT', headers: await getHeaders(), body: JSON.stringify({}) });
  await handleErr(res, 'Failed to pay debt');
  return res.json();
}


// --- Workspaces ---
export async function fetchWorkspaces() {
  const res = await fetch(`${API_URL}/workspaces`, { headers: await getHeaders(), cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch workspaces');
  const json = await res.json();
  return json.data;
}

export async function createWorkspace(data: { name: string, type: string }) {
  const res = await fetch(`${API_URL}/workspaces`, { method: 'POST', headers: await getHeaders(), body: JSON.stringify(data) });
  if (!res.ok) throw new Error('Failed to create workspace');
  return res.json();
}


// ─── Currency Rates ─────────────────────────────────────────────────

export async function fetchCurrencyRates(): Promise<Record<string, number>> {
  const res = await fetch(`${API_URL}/currency-rates`, {
    headers: await getHeaders(),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch currency rates');
  const json = await res.json();
  return json.rates;
}


export async function updateProfile(data: { name?: string; image?: string }) {
  const res = await fetch(`${API_URL}/users/me`, {
    method: 'PATCH',
    headers: await getHeaders(),
    body: JSON.stringify(data),
  });
  await handleErr(res, 'Failed to update profile');
  return res.json();
}


// ─── Workspace Members (P0-2) ────────────────────────────────────────

export interface WorkspaceMember {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  joined_at: string;
}

export async function fetchWorkspaceMembers(wsId: string): Promise<WorkspaceMember[]> {
  const res = await fetch(`${API_URL}/workspaces/${wsId}/members`, {
    headers: await getHeaders(),
    cache: 'no-store',
  });
  await handleErr(res, 'Failed to fetch members');
  const json = await res.json();
  return json.data;
}

export async function inviteWorkspaceMember(wsId: string, email: string, role: string): Promise<{ invite_url: string }> {
  const res = await fetch(`${API_URL}/workspaces/${wsId}/invite`, {
    method: 'POST',
    headers: await getHeaders(),
    body: JSON.stringify({ email, role }),
  });
  await handleErr(res, 'Failed to invite member');
  return res.json();
}

export async function removeWorkspaceMember(wsId: string, memberId: string): Promise<void> {
  const res = await fetch(`${API_URL}/workspaces/${wsId}/members/${memberId}`, {
    method: 'DELETE',
    headers: await getHeaders(),
    body: JSON.stringify({}),
  });
  await handleErr(res, 'Failed to remove member');
}

export async function joinWorkspace(token: string): Promise<{ workspace_id: string }> {
  const res = await fetch(`${API_URL}/workspaces/join`, {
    method: 'POST',
    headers: await getHeaders(),
    body: JSON.stringify({ token }),
  });
  await handleErr(res, 'Failed to join workspace');
  return res.json();
}
