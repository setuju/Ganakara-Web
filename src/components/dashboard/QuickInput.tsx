'use client';

import { useState, useRef, useEffect } from 'react';
import { Mic, Camera, Send, Loader2, Check, X, ChevronDown, Square } from 'lucide-react';
import { Button } from '../ui/Button';
import { parseTransactions, createTransaction, sendReceipt, type ParsedTransaction } from '@/lib/api';
import { getCategoryStyle, type TransactionFlow } from '@/lib/category-emoji';
import { CategoryPicker } from './CategoryPicker';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';
import { useCurrency } from '@/components/providers/CurrencyProvider';

type InputSource = 'text' | 'voice' | 'receipt';

interface PreviewItem {
  id: string;
  data: ParsedTransaction;
  confirmed: boolean;
  categoryOverride?: string;
}

function toFlow(type: 'income' | 'expense'): TransactionFlow {
  return type === 'income' ? 'INCOME' : 'EXPENSE';
}

async function compressReceiptImage(file: File, maxWidth = 1280, quality = 0.82): Promise<{ base64: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const width = Math.round(img.width * scale);
      const height = Math.round(img.height * scale);

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context tidak tersedia'));
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL('image/jpeg', quality);
      const commaIdx = dataUrl.indexOf(',');
      resolve({
        base64: commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl,
        mimeType: 'image/jpeg',
      });
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Gagal memuat gambar struk'));
    };

    img.src = objectUrl;
  });
}

export function QuickInput({ onSuccess }: { onSuccess: () => void }) {
  const { format } = useCurrency();
  const t = useTranslations('QuickInput');
  const [text, setText] = useState('');
  const [inputSource, setInputSource] = useState<InputSource>('text');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previews, setPreviews] = useState<PreviewItem[] | null>(null);
  const [pickerIndex, setPickerIndex] = useState<number | null>(null);

  // Voice State
  const [listening, setListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [liveInterim, setLiveInterim] = useState('');
  const [countdown, setCountdown] = useState(30);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finalizeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countdownTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const finalTextRef = useRef('');
  
  // Camera State
  const [scanning, setScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      try { recognitionRef.current?.abort(); } catch (err) { console.warn(err); }
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      if (finalizeTimerRef.current) clearTimeout(finalizeTimerRef.current);
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    };
  }, []);

  // --- VOICE LOGIC ---
  const cleanupVoiceTimers = () => {
    if (silenceTimerRef.current) { clearTimeout(silenceTimerRef.current); silenceTimerRef.current = null; }
    if (finalizeTimerRef.current) { clearTimeout(finalizeTimerRef.current); finalizeTimerRef.current = null; }
    if (countdownTimerRef.current) { clearInterval(countdownTimerRef.current); countdownTimerRef.current = null; }
  };

  const commitVoice = () => {
    const final = finalTextRef.current.trim();
    if (final) {
      setText((prev) => (prev ? `${prev} ${final}` : final));
      setInputSource('voice');
    }
    finalTextRef.current = '';
  };

  const stopVoice = (commit: boolean) => {
    try { recognitionRef.current?.stop(); } catch (err) { console.warn(err); }
    recognitionRef.current = null;
    cleanupVoiceTimers();
    if (commit) commitVoice();
    setListening(false);
    setIsFinalizing(false);
    setLiveTranscript('');
    setLiveInterim('');
    setCountdown(30);
  };

  const startVoice = () => {
    if (typeof window === 'undefined') return;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      toast.error('Browser tidak mendukung Voice Input. Gunakan Chrome/Edge terbaru.');
      return;
    }

    if (listening) {
      stopVoice(true);
      return;
    }

    const rec = new SR();
    rec.lang = 'id-ID';
    rec.continuous = true;
    rec.interimResults = true;

    finalTextRef.current = '';
    setLiveTranscript('');
    setLiveInterim('');
    setCountdown(30);
    setIsFinalizing(false);

    const resetSilence = () => {
      setIsFinalizing(false);
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      if (finalizeTimerRef.current) clearTimeout(finalizeTimerRef.current);
      silenceTimerRef.current = setTimeout(() => {
        setIsFinalizing(true);
        finalizeTimerRef.current = setTimeout(() => stopVoice(true), 1500);
      }, 500);
    };

    rec.onresult = (event: SpeechRecognitionEvent) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTextRef.current += t + ' ';
        } else {
          interim += t;
        }
      }
      setLiveTranscript(finalTextRef.current.trim());
      setLiveInterim(interim);
      resetSilence();
    };

    rec.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (event.error && event.error !== 'aborted' && event.error !== 'no-speech') {
        console.error('Voice error:', event.error);
      }
    };

    rec.onend = () => {
      cleanupVoiceTimers();
      setListening(false);
      setIsFinalizing(false);
    };

    recognitionRef.current = rec;
    try {
      rec.start();
    } catch (err) {
      console.error(err);
      return;
    }

    setListening(true);
    resetSilence();

    let remaining = 30;
    countdownTimerRef.current = setInterval(() => {
      remaining -= 1;
      setCountdown(remaining);
      if (remaining <= 0) stopVoice(true);
    }, 1000);
  };

  // --- CAMERA LOGIC ---
  const handleCameraClick = () => fileInputRef.current?.click();

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScanning(true);
    try {
      const { base64, mimeType } = await compressReceiptImage(file);
      const ocrText = await sendReceipt(base64, mimeType);
      if (ocrText.trim()) {
        setText(ocrText);
        setInputSource('receipt');
        toast.success('Struk berhasil dibaca! Memproses...');
        // AUTO-PARSE: Langsung panggil AI Parser setelah teks didapat
        await processText(ocrText);
      } else {
        toast.error('Struk tidak dapat terbaca. Coba foto yang lebih jelas.');
      }
    } catch (err) {
      console.error(err);
      const errorMsg = err instanceof Error ? err.message : 'Gagal scan struk.';
      toast.error(`Scan Gagal: ${errorMsg}`);
    } finally {
      setScanning(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // --- PARSE & SAVE LOGIC ---
  const processText = async (textToParse: string) => {
    if (!textToParse.trim()) return;
    setLoading(true);
    try {
      const parsed = await parseTransactions(textToParse);
      if (parsed.length === 0) {
        toast.error('Tidak dapat mem-parse transaksi. Coba format lain.');
        return;
      }
      setPreviews(parsed.map((p, i) => ({ id: String(i), data: p, confirmed: true })));
    } catch (err) {
      console.error(err);
      toast.error('Gagal parse. Cek koneksi ke API.');
    } finally {
      setLoading(false);
    }
  };

  const handleParse = (e: React.FormEvent) => {
    e.preventDefault();
    processText(text);
  };

  const toggleConfirm = (id: string) => {
    setPreviews(prev => prev?.map(p => (p.id === id ? { ...p, confirmed: !p.confirmed } : p)) ?? null);
  };

  const removeItem = (id: string) => {
    setPreviews(prev => {
      const next = prev?.filter(p => p.id !== id) ?? null;
      return next && next.length > 0 ? next : null;
    });
  };

  const updateCategory = (index: number, categoryKey: string) => {
    setPreviews(prev => {
      if (!prev) return prev;
      const next = [...prev];
      next[index] = { ...next[index], categoryOverride: categoryKey };
      return next;
    });
    setPickerIndex(null);
  };

  const effectiveCategory = (item: PreviewItem): string => item.categoryOverride ?? item.data.category;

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
          category: effectiveCategory(item),
          rawText: item.data.rawText,
          source: inputSource,
        });
      }
      setPreviews(null);
      setText('');
      setInputSource('text');
      toast.success('Transaksi berhasil disimpan!');
      onSuccess();
    } catch (err) {
      console.error(err);
      toast.error('Gagal menyimpan sebagian transaksi. Refresh untuk cek.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setPickerIndex(null);
    setPreviews(null);
  };

  const confirmedCount = previews?.filter(p => p.confirmed).length ?? 0;
  const pickerTarget = pickerIndex !== null && previews ? previews[pickerIndex] : undefined;

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-card-border bg-card p-2 shadow-sm transition-shadow focus-within:shadow-md focus-within:border-brand/30">
        <form onSubmit={handleParse} className="flex flex-col gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (!e.target.value.trim()) setInputSource('text');
            }}
            placeholder={t("placeholder")}
            className="w-full bg-transparent px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
            disabled={loading || saving || listening || scanning}
          />
          <div className="flex items-center justify-between border-t border-card-border px-1 pt-2">
            <div className="flex gap-1">
              <Button
                type="button"
                variant={listening ? "primary" : "ghost"}
                className={`h-9 px-3 ${listening ? 'animate-pulse' : 'text-ai'}`}
                title="Voice Input"
                onClick={startVoice}
                disabled={scanning || saving}
              >
                {listening ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="h-9 px-3 text-ai"
                title="Scan Receipt"
                onClick={handleCameraClick}
                disabled={listening || saving || scanning}
              >
                {scanning ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
              </Button>
              <input ref={fileInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFile} />
            </div>
            <Button type="submit" className="h-9 gap-2 px-4" disabled={loading || saving || listening || scanning || !text.trim()}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><span className="hidden sm:inline">Parse</span><Send className="h-4 w-4" /></>}
            </Button>
          </div>
        </form>
      </div>

      {listening && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" role="dialog" aria-modal="true" onClick={() => stopVoice(false)}>
          <div className="w-full max-w-md rounded-2xl bg-card border border-card-border p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-bold flex items-center gap-2 transition-colors ${isFinalizing ? 'text-brand' : 'text-ink'}`}>
                {!isFinalizing && (
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-semantic-expense opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-semantic-expense" />
                  </span>
                )}
                {isFinalizing ? 'Memproses...' : 'Mendengarkan...'}
              </h3>
              <span className="text-xs font-mono px-2 py-1 rounded-full bg-surface-border text-ink-muted font-bold">
                {countdown}s
              </span>
            </div>

            <div className="flex justify-center my-6 relative">
              <div className={`absolute inset-0 flex items-center justify-center ${isFinalizing ? '' : 'animate-ping'}`} style={{ animationDuration: '1.5s' }}>
                <div className={`h-24 w-24 rounded-full ${isFinalizing ? 'bg-brand/10' : 'bg-brand/20'}`} />
              </div>
              <div className={`relative flex h-20 w-20 items-center justify-center rounded-full text-white shadow-lg transition-colors ${isFinalizing ? 'bg-brand/50' : 'bg-brand'}`}>
                {isFinalizing ? <Loader2 className="h-8 w-8 animate-spin" /> : <Mic className="h-8 w-8" />}
              </div>
            </div>

            <div className="rounded-lg bg-surface/50 dark:bg-surface-border/10 border border-card-border p-4 min-h-[96px] max-h-[160px] overflow-y-auto mb-2">
              {liveTranscript || liveInterim ? (
                <p className="text-sm text-ink leading-relaxed">
                  <span className="font-medium">{liveTranscript}</span>
                  <span className="text-ink-muted italic"> {liveInterim}</span>
                </p>
              ) : (
                <p className="text-sm text-ink-muted italic">Ucapkan transaksi Anda...</p>
              )}
            </div>

            <p className={`text-xs text-center mb-6 transition-opacity ${isFinalizing ? 'text-brand font-medium' : 'text-ink-muted'}`}>
              {isFinalizing ? 'Menyelesaikan dalam 1.5 detik...' : 'Otomatis selesai jika diam 1.5 detik.'}
            </p>

            <div className="flex gap-2">
              <Button type="button" variant="secondary" onClick={() => stopVoice(false)} className="flex-1">
                Batal
              </Button>
              <Button type="button" onClick={() => stopVoice(true)} className="flex-1">
                <Check className="mr-1.5 h-4 w-4" /> Selesai
              </Button>
            </div>
          </div>
        </div>
      )}

      {previews && previews.length > 0 && (
        <div className="rounded-xl border border-card-border bg-card p-3 shadow-sm">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-medium text-ink">Preview ({confirmedCount}/{previews.length} dipilih)</h3>
            <button type="button" onClick={handleCancel} className="text-xs text-ink-muted hover:text-ink">Batal</button>
          </div>
          <ul className="space-y-2">
            {previews.map((item, index) => {
              const style = getCategoryStyle(effectiveCategory(item), item.data.rawText);
              return (
                <li key={item.id} className={`flex items-center gap-2 rounded-lg border p-2 ${item.confirmed ? 'border-brand/20 bg-brand/5' : 'border-card-border opacity-60'}`}>
                  <button type="button" onClick={() => toggleConfirm(item.id)} className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${item.confirmed ? 'border-brand bg-brand text-white' : 'border-card-border'}`} aria-label={item.confirmed ? 'Batalkan pilihan' : 'Pilih'}>
                    {item.confirmed && <Check className="h-3 w-3" />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className={`text-sm font-medium ${item.data.type === 'income' ? 'text-semantic-income' : 'text-semantic-expense'}`}>
                        {item.data.type === 'income' ? '+' : '-'} {format(item.data.amount)}
                      </span>
                      <button type="button" onClick={() => setPickerIndex(index)} className="flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold hover:opacity-80 focus:outline-none focus:ring-1 focus:ring-brand" style={{ backgroundColor: style.bgColor, color: style.color }} title="Ubah kategori">
                        {style.emoji} {style.label} <ChevronDown className="h-3 w-3 opacity-70" />
                      </button>
                    </div>
                    {item.data.rawText && <p className="truncate text-xs text-ink-muted">{item.data.rawText}</p>}
                  </div>
                  <button type="button" onClick={() => removeItem(item.id)} className="shrink-0 text-ink-muted hover:text-semantic-expense" title="Hapus dari preview">
                    <X className="h-4 w-4" />
                  </button>
                </li>
              );
            })}
          </ul>
          <Button type="button" onClick={handleSaveAll} className="mt-3 w-full" disabled={saving || confirmedCount === 0}>
            {saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Menyimpan...</> : <>Konfirmasi &amp; Simpan ({confirmedCount})</>}
          </Button>
        </div>
      )}

      {pickerTarget && pickerIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setPickerIndex(null)} role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-xl bg-card p-4 shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-medium text-ink">Pilih Kategori</h3>
              <button type="button" onClick={() => setPickerIndex(null)} className="text-ink-muted hover:text-ink" aria-label="Tutup"><X className="h-4 w-4" /></button>
            </div>
            <CategoryPicker flow={toFlow(pickerTarget.data.type)} onSelect={(key) => updateCategory(pickerIndex, key)} />
          </div>
        </div>
      )}
    </div>
  );
}
