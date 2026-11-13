import { Mic, Camera, Send } from 'lucide-react';
import { Button } from '../ui/Button';

export function QuickInput() {
  return (
    <div className="rounded-xl border border-surface-border bg-white p-2 shadow-sm transition-shadow focus-within:shadow-md focus-within:border-brand/30">
      <form className="flex flex-col gap-2">
        <input 
          type="text" 
          placeholder="Ketik transaksi (cth: Beli kopi 25rb)..." 
          className="w-full bg-transparent px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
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
          <Button type="submit" className="h-9 gap-2 px-4">
            <span className="hidden sm:inline">Simpan</span>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
