'use client';


const IS_MAINTENANCE = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === "true";
import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { chatWithAssistant, type ChatMessage } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Halo! Saya Asisten Ganakara. Ada yang bisa saya bantu dengan keuanganmu hari ini?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll ke bawah setiap ada pesan baru
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      if (IS_MAINTENANCE) {
        const isEn = typeof window !== "undefined" && window.location.pathname.startsWith("/en");
        setMessages(prev => [...prev, { role: "assistant", content: isEn ? "Assistant is temporarily unavailable during maintenance. Please try again later." : "Asisten AI sementara dinonaktifkan selama pemeliharaan. Silakan coba lagi nanti." }]);
        return;
      }
      const reply = await chatWithAssistant(newMessages);
      setMessages([...newMessages, { role: 'assistant', content: reply }]);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Gagal menghubungi AI.';
      setMessages([...newMessages, { role: 'assistant', content: `⚠️ ${errorMsg}` }]);
    } finally {
      setLoading(false);
    }
  };

  if (IS_MAINTENANCE) return null;

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-20 md:bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2",
          isOpen && "hidden"
        )}
        title="Tanya Asisten AI"
      >
        <MessageSquare className="h-6 w-6" />
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex h-[500px] w-[calc(100vw-2rem)] md:w-[380px] flex-col overflow-hidden rounded-2xl border border-card-border bg-card shadow-2xl animate-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between bg-brand px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <span className="font-semibold">Asisten AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface/30 dark:bg-surface-border/10">
            {messages.map((msg, idx) => (
              <div key={idx} className={cn("flex gap-2 text-sm", msg.role === 'user' ? "flex-row-reverse" : "flex-row")}>
                <div className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                  msg.role === 'user' ? "bg-brand/20 text-brand" : "bg-surface-border text-ink-muted dark:bg-surface-border/50"
                )}>
                  {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div className={cn(
                  "rounded-2xl px-4 py-2 max-w-[75%]",
                  msg.role === 'user' 
                    ? "bg-brand text-white rounded-tr-sm" 
                    : "bg-card border border-card-border rounded-tl-sm"
                )}>
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-2 text-sm flex-row">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-border text-ink-muted dark:bg-surface-border/50">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="rounded-2xl px-4 py-3 bg-card border border-card-border rounded-tl-sm flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-brand" />
                  <span className="text-ink-muted">Sedang berpikir...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="border-t border-card-border p-3 bg-card flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tanya sesuatu..."
              className="flex-1 rounded-xl border border-card-border bg-surface/50 dark:bg-surface-border/20 px-4 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
              disabled={loading}
            />
            <Button type="submit" className="h-10 w-10 p-0 rounded-xl shrink-0" disabled={loading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      )}
    </>
  );
}
