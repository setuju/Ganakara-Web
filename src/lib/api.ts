import { getSession } from 'next-auth/react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
const MOCK_USER_ID = '11111111-1111-1111-1111-111111111111'; // Fallback demo

async function getHeaders() {
  const session = await getSession();
  const userId = session?.user?.id || MOCK_USER_ID;
  
  return {
    'Content-Type': 'application/json',
    'x-user-id': String(userId),
  };
}

export async function fetchTransactions() {
  const res = await fetch(`${API_URL}/transactions`, {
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
