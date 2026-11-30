/**
 * Presentation-layer formatters for Ganakara.
 * Zero DB changes — transforms existing data for display.
 */

// Kata sambung & keterangan waktu yang tidak perlu di UI
const FILLER_WORDS = /\b(?:dan|trus|terus|lalu|kemudian|jadi|aku|dari|di|ke|sama|untuk|kemarin|kemaren|kmrn|tadi|lusa|besok|smlm|semalam|hari\s+ini)\b/gi;

// Nominal: 10rb, 500k, 1.5jt, 50.000, dll
const NOMINAL_REGEX = /\b\d+(?:[.,]\d+)?\s*(?:rb|ribu|k|jt|juta)?\b/gi;

// Slang nominal: ceban, gocap, goceng, dll
const SLANG_REGEX = /\b(?:ceban|gocap|goceng|cepek|gopek|seceng|noban|ceng)\b/gi;

/**
 * Membersihkan raw_text transaksi menjadi deskripsi ringkas.
 * Verb tetap dipertahankan — hanya kata sambung, waktu, dan nominal dibuang.
 */
export function cleanDescription(rawText: string, fallbackLabel: string): string {
  if (!rawText || !rawText.trim()) return fallbackLabel;

  let text = rawText.trim();

  // 1. Buang nominal (angka + suffix)
  text = text.replace(NOMINAL_REGEX, '');

  // 2. Buang slang nominal
  text = text.replace(SLANG_REGEX, '');

  // 3. Buang kata sambung & waktu
  text = text.replace(FILLER_WORDS, '');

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
