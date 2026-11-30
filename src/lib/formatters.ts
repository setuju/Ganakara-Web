/**
 * Presentation-layer formatters for Ganakara.
 * Zero DB changes — transforms existing data for display.
 */

const VERB_PREFIXES = /^(?:beli|bayar|jajan|dapat|terima|trus|dan|aku|isi|top\s?up|tf|transfer|makan|minum|sarapan|maksi|makmal|ngeprint|nonton|ngegym|nyalon|cukur)\s+/i;

const NOMINAL_REGEX = /\s*(?:rp\.?\s*)?\d+(?:[.,]\d+)?\s*(?:rb|ribu|k|jt|juta)?\b/gi;
const SLANG_REGEX = /\b(?:ceban|gocap|goceng|cepek|gopek|seceng|noban|ceng)\b/gi;
const CONJUNCTIONS = /\b(?:dan|trus|untuk|di|ke|dari|sama|sama2)\b/gi;

/**
 * Membersihkan raw_text transaksi menjadi deskripsi ringkas.
 * Contoh:
 *   "beli kr bakal ceban"        → "Kr Bakal"
 *   "jajan 200rb"                → "Jajan"
 *   "trus dapat uang dari ibu"   → "Uang Dari Ibu"
 *   "beli kopi 25 rb"            → "Kopi"
 *   "15rb"                       → "[fallbackLabel]"
 */
export function cleanDescription(rawText: string, fallbackLabel: string): string {
  if (!rawText || !rawText.trim()) return fallbackLabel;

  let text = rawText.trim();

  // 1. Buang prefix verb
  text = text.replace(VERB_PREFIXES, '');

  // 2. Buang nominal
  text = text.replace(NOMINAL_REGEX, '');

  // 3. Buang slang nominal
  text = text.replace(SLANG_REGEX, '');

  // 4. Buang kata hubung berlebih
  text = text.replace(CONJUNCTIONS, '');

  // 5. Buang tanda baca (kecuali spasi & alfanumerik)
  text = text.replace(/[^\w\s]/g, '');

  // 6. Rapikan spasi
  text = text.replace(/\s+/g, ' ').trim();

  // 7. Title Case
  if (text.length > 0) {
    text = text
      .toLowerCase()
      .split(' ')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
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
