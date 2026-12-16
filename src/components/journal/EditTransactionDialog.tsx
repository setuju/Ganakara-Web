'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { updateTransaction } from '@/lib/api';

interface EditTransactionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  transaction: {
    id: string;
    amount: string;
    type: 'income' | 'expense';
    category: string;
    raw_text: string;
  } | null;
}

export function EditTransactionDialog({ isOpen, onClose, onSuccess, transaction }: EditTransactionDialogProps) {
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [category, setCategory] = useState('');
  const [rawText, setRawText] = useState('');

  // Sinkronisasi data saat modal dibuka
  useEffect(() => {
    const timer = setTimeout(() => {
      if (transaction && isOpen) {
        setAmount(parseFloat(transaction.amount).toString());
        setType(transaction.type);
        setCategory(transaction.category);
        setRawText(transaction.raw_text || '');
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [transaction, isOpen]);

  if (!isOpen || !transaction) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateTransaction(transaction.id, {
        amount: parseFloat(amount),
        type,
        category,
        rawText: rawText.trim() || undefined,
      });
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      toast.error('Gagal menyimpan perubahan. Cek koneksi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity">
      <div 
        className="w-full max-w-md rounded-2xl bg-card border border-card-border p-6 shadow-xl animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Edit Transaksi</h2>
          <button onClick={onClose} className="text-ink-muted hover:text-foreground transition">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink-muted mb-1">Catatan (Raw Text)</label>
            <input
              type="text"
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              className="w-full rounded-lg border border-card-border bg-surface/50 dark:bg-surface-border/20 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
              placeholder="cth: Beli kopi"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink-muted mb-1">Nominal (Rp)</label>
              <input
                type="number"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-lg border border-card-border bg-surface/50 dark:bg-surface-border/20 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-muted mb-1">Tipe</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as 'income' | 'expense')}
                className="w-full rounded-lg border border-card-border bg-surface/50 dark:bg-surface-border/20 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
              >
                <option value="expense">Pengeluaran</option>
                <option value="income">Pemasukan</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-muted mb-1">Kategori (Key)</label>
            <input
              type="text"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-card-border bg-surface/50 dark:bg-surface-border/20 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
              placeholder="cth: food.coffee"
            />
            <p className="text-[10px] text-ink-muted mt-1">*Gunakan key kategori (contoh: transport.fuel)</p>
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
              Batal
            </Button>
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Simpan Perubahan'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
