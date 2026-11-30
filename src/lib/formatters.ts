/**
 * Presentation-layer formatters for Ganakara.
 * Zero DB changes — transforms existing data for display.
 */

// Kata sambung yang dibuang (tidak penting untuk konteks transaksi)
const CONJUNCTIONS = /\b(?:dan|trus|terus|lalu|kemudian|jadi|aku|dari|di|ke|sama|untuk)\b/gi;

// Nominal: 10rb, 500k, 1.5jt, 50.000, dll
const NOMINAL_REGEX = /\b\d+(?:[.,]\d+)?\s*(?:rb|ribu|k|jt|juta)?\b/gi;

// Slang nominal: ceban, gocap, goceng, dll
const SLANG_REGEX = /\b(?:ceban|gocap|goceng|cepek|gopek|seceng|noban|ceng)\b/gi;

/**
 * Membersihkan raw_text transaksi menjadi deskripsi ringkas.
 * Verb tetap dipertahankan — hanya kata sambung dan nominal dibuang.
 *
 * Contoh:
 *   "beli kopi 10rb"                    → "Beli kopi"
 *   "jajan rokok malboro 30rb"          → "Jajan rokok malboro"
 *   "dapat uang jajan dari ombar 100rb" → "Dapat uang jajan ombar"
 *   "trus dapat uang dari ibu"          → "Dapat uang ibu"
 *   "15rb"                              → "[fallbackLabel]"
 */
export function cleanDescription(rawText: string, fallbackLabel: string): string {
  if (!rawText || !rawText.trim()) return fallbackLabel;

  let text = rawText.trim();

  // 1. Buang nominal (angka + suffix)
  text = text.replace(NOMINAL_REGEX, '');

  // 2. Buang slang nominal
  text = text.replace(SLANG_REGEX, '');

  // 3. Buang kata sambung (dan, trus, dari, dll)
  text = text.replace(CONJUNCTIONS, '');

  // 4. Rapikan spasi (multiple → single)
  text = text.replace(/\s+/g, ' ').trim();

  // 5. Capitalize first letter
  if (text.length > 0) {
    text = text.charAt(0).toUpperCase() + text.slice(1);
  }

  return text || fallbackLabel;
}

export interface DateGroup<T> {
  dateKey: string;
  dateLabel: string;
  items: T[];
}

/**
 * Kelompokkan transaksi berdasarkan tanggal (lokal).
 * Asumsi: input sudah terurut menurun (newest first) — output juga terurut menurun.
 */
export function groupTransactionsByDate<T extends { occurred_at: string }>(
  transactions: T[]
): DateGroup<T>[] {
  const groups = new Map<string, DateGroup<T>>();

  for (const tx of transactions) {
    const d = new Date(tx.occurred_at);
    const dateKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    if (!groups.has(dateKey)) {
      groups.set(dateKey, {
        dateKey,
        dateLabel: d.toLocaleDateString('id-ID', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
        items: [],
      });
    }
    groups.get(dateKey)!.items.push(tx);
  }

  return Array.from(groups.values()).sort((a, b) => b.dateKey.localeCompare(a.dateKey));
}
