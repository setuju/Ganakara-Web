'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mic, Camera, Send, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { createTransaction } from '@/lib/api';

export function QuickInput() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    try {
      // Parser sederhana: Ambil angka dari teks (misal: "Beli kopi 25rb" -> 25000)
      const match = text.match(/(\d+)(rb|k|jt)?/i);
      let amount = 0;
      
      if (match) {
        amount = parseInt(match[1]);
        const suffix = match[2]?.toLowerCase();
        if (suffix === 'rb' || suffix === 'k') amount *= 1000;
        if (suffix === 'jt') amount *= 1000000;
      }

      if (amount === 0) {
        alert("Nominal tidak ditemukan. Contoh: 'Beli kopi 25rb'");
        return;
      }

      // Deteksi tipe (Pemasukan vs Pengeluaran)
      const isIncome = /gaji|dapat|masuk|bonus|untung/i.test(text);
      
      await createTransaction({
        amount,
        type: isIncome ? 'income' : 'expense',
        category: isIncome ? 'Income' : 'Uncategorized',
        rawText: text,
        source: 'text'
      });
      
      setText('');
      // Refresh halaman agar daftar transaksi terupdate
      window.location.reload(); 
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
          placeholder="Ketik transaksi (cth: Beli kopi 25rb)..." 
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
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <span className="hidden sm:inline">Simpan</span>
                <Send className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
