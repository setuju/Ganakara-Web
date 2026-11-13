// URL API Backend (Lokal)
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// ID User Sementara (Sampai NextAuth selesai)
const MOCK_USER_ID = '11111111-1111-1111-1111-111111111111';

export async function fetchTransactions() {
  const res = await fetch(`${API_URL}/transactions`, {
    headers: {
      'x-user-id': MOCK_USER_ID
    },
    cache: 'no-store'
  });
  if (!res.ok) throw new Error('Failed to fetch transactions');
  const json = await res.json();
  return json.data;
}

export async function createTransaction(data: { amount: number, type: 'income'|'expense', category: string, rawText?: string, source: string }) {
  const res = await fetch(`${API_URL}/transactions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': MOCK_USER_ID
    },
    body: JSON.stringify({
      amount: data.amount,
      type: data.type,
      category: data.category,
      rawText: data.rawText,
      source: data.source
    })
  });
  if (!res.ok) throw new Error('Failed to create transaction');
  return res.json();
}
