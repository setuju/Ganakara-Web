'use client';

import { useState } from 'react';
import { Mic, Camera, Send, Loader2, Check, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { parseTransactions, createTransaction, type ParsedTransaction } from '@/lib/api';
import { getCategoryStyle } from '@/lib/category-emoji';

interface PreviewItem {
  id: string;
  data: ParsedTransaction;
  confirmed: boolean;
}

export function QuickInput({ onSuccess }: { onSuccess: () => void }) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previews, setPreviews] = useState<PreviewItem[] | null>(null);

  const handleParse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      const parsed = await parseTransactions(text);
      if (parsed.length === 0) {
        alert('Tidak dapat mem-parse transaksi. Coba format lain, misalnya: "Beli kopi 25rb".');
        return;
      }
      setPreviews(parsed.map((p, i) => ({ id: String(i), data: p, confirmed: true })));
    } catch (err) {
      console.error(err);
      alert('Gagal parse. Cek koneksi ke API.');
    } finally {
      setLoading(false);
    }
  };

  const toggleConfirm = (id: string) => {
    setPreviews(prev =>
      prev?.map(p => (p.id === id ? { ...p, confirmed: !p.confirmed } : p)) ?? null,
    );
  };

  const removeItem = (id: string) => {
    setPreviews(prev => {
      const next = prev?.filter(p => p.id !== id) ?? null;
      return next && next.length > 0 ? next : null;
    });
  };

  const handleSaveAll = async () => {
    if (!previews) return;
    const toSave = previews.filter(p => p.confirmed);
    if (toSave.length === 0) return;
    setSaving(true);
    try {
      for (const item of toSave) {
        await createTransaction({
          amount: item.data.amount,
          type: item.data.type,
          category: item.data.category,
          rawText: item.data.rawText,
          source: 'text',
        });
      }
      setPreviews(null);
      setText('');
      onSuccess();
    } catch (err) {
      console.error(err);
      alert('Gagal menyimpan sebagian transaksi. Refresh untuk cek.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => setPreviews(null);
  const confirmedCount = previews?.filter(p => p.confirmed).length ?? 0;

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-surface-border bg-white p-2 shadow-sm transition-shadow focus-within:shadow-md focus-within:border-brand/30">
        <form onSubmit={handleParse} className="flex flex-col gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ketik transaksi (cth: Beli kopi 25 rb dan bayar listrik 200 rb)..."
            className="w-full bg-transparent px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
            disabled={loading || saving}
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
            <Button
              type="submit"
              className="h-9 gap-2 px-4"
              disabled={loading || saving || !text.trim()}
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <span className="hidden sm:inline">Parse</span>
                  <Send className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </form>
      </div>

      {previews && previews.length > 0 && (
        <div className="rounded-xl border border-surface-border bg-white p-3 shadow-sm">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-medium text-ink">
              Preview ({confirmedCount}/{previews.length} dipilih)
            </h3>
            <button
              type="button"
              onClick={handleCancel}
              className="text-xs text-ink-muted hover:text-ink"
            >
              Batal
            </button>
          </div>
          <ul className="space-y-2">
            {previews.map(item => (
              <li
                key={item.id}
                className={`flex items-center gap-2 rounded-lg border p-2 ${
                  item.confirmed
                    ? 'border-brand/20 bg-brand/5'
                    : 'border-surface-border opacity-60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleConfirm(item.id)}
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                    item.confirmed ? 'border-brand bg-brand text-white' : 'border-surface-border'
                  }`}
                  aria-label={item.confirmed ? 'Batalkan pilihan' : 'Pilih'}
                >
                  {item.confirmed && <Check className="h-3 w-3" />}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className={`text-sm font-medium ${
                        item.data.type === 'income' ? 'text-income' : 'text-expense'
                      }`}
                    >
                      {item.data.type === 'income' ? '+' : '-'}Rp{' '}
                      {item.data.amount.toLocaleString('id-ID')}
                    </span>
                    {(() => {
                      const style = getCategoryStyle(item.data.category, item.data.rawText);
                      return (
                        <span
                          className="rounded-full px-2 py-0.5 text-xs font-semibold"
                          style={{ backgroundColor: style.bgColor, color: style.color }}
                        >
                          {style.emoji} {style.label}
                        </span>
                      );
                    })()}
                  </div>
                  {item.data.rawText && (
                    <p className="truncate text-xs text-ink-muted">{item.data.rawText}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="shrink-0 text-ink-muted hover:text-expense"
                  title="Hapus dari preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
          <Button
            onClick={handleSaveAll}
            className="mt-3 w-full"
            disabled={saving || confirmedCount === 0}
          >
            {saving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>Konfirmasi &amp; Simpan ({confirmedCount})</>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
