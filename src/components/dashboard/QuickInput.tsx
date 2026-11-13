'use client';

import { useState } from 'react';
import { Mic, Camera, Send, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { createTransaction } from '@/lib/api';

// Fungsi sederhana untuk menebak kategori dari teks
function guessCategory(text: string, isIncome: boolean) {
  const lower = text.toLowerCase();
  if (isIncome) return 'Income';
  if (/kopi|makan|jajan|nasi|bakso|mie|ayam|resto|cafe|kfc|mcd/i.test(lower)) return 'Food';
  if (/bensin|ojek|gojek|grab|tol|parkir|bengkel/i.test(lower)) return 'Transport';
  if (/baju|sepatu|belanja|toko|shopee|tokped/i.test(lower)) return 'Shopping';
  if (/listrik|air|wifi|internet|pulsa|kuota/i.test(lower)) return 'Bills';
  return 'Uncategorized';
}

export function QuickInput({ onSuccess }: { onSuccess: () => void }) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    try {
      // 1. Deteksi tipe (Pemasukan vs Pengeluaran)
      const isIncome = /gaji|dapat|masuk|bonus|untung|freelance/i.test(text);
      
      // 2. Regex untuk menangkap nominal (contoh: 25rb, 25 rb, 2jt, 50000)
      const match = text.match(/(\d+(?:[.,]\d+)?)\s*(rb|ribu|k|jt|juta)?/i);
      let amount = 0;
      
      if (match) {
        amount = parseFloat(match[1].replace(',', '.'));
        const suffix = match[2]?.toLowerCase();
        if (suffix === 'rb' || suffix === 'ribu' || suffix === 'k') amount *= 1000;
        if (suffix === 'jt' || suffix === 'juta') amount *= 1000000;
      }

      if (amount === 0) {
        alert("Nominal tidak ditemukan. Contoh: 'Beli kopi 25rb'");
        return;
      }

      // 3. Tebak Kategori
      const category = guessCategory(text, isIncome);
      
      await createTransaction({
        amount,
        type: isIncome ? 'income' : 'expense',
        category,
        rawText: text,
        source: 'text'
      });
      
      setText('');
      onSuccess(); // Refresh data di parent component
    } catch (err) {
      console.error(err);
      alert('Gagal menyimpan transaksi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-surface-border bg-white p-2 shadow-sm transition-shadow focus-within:shadow-md focus-within:border-brand/30">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input 
          type="text" 
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ketik transaksi (cth: Beli kopi 25 rb)..." 
          className="w-full bg-transparent px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          disabled={loading}
        />
        <div className="flex items-center justify-between border-t border-surface-border px-1 pt-2">
          <div className="flex gap-1">
            <Button type="button" variant="ghost" className="h-9 px-3 text-ai" title="Voice Input">
              <Mic className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" className="h-9 px-3 text-ai" title="Scan Receipt">
              <Camera className="h-4 w-4" />
            </Button>
          </div>
          <Button type="submit" className="h-9 gap-2 px-4" disabled={loading || !text.trim()}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><span className="hidden sm:inline">Simpan</span><Send className="h-4 w-4" /></>}
          </Button>
        </div>
      </form>
    </div>
  );
}
