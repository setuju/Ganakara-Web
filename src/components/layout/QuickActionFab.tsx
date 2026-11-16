'use client';

import { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { QuickInput } from '@/components/dashboard/QuickInput';

export function QuickActionFab() {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll while modal open
  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = original; };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen]);

  const handleSuccess = () => {
    // Notify all listening pages (Dashboard, Journal, Ledger, Reports) to reload data
    window.dispatchEvent(new CustomEvent('ganakara:tx-created'));
    setIsOpen(false);
  };

  return (
    <>
      {/* FAB — hidden when modal open */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Catat transaksi cepat"
        title="Catat transaksi cepat"
        className={`fixed bottom-20 md:bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 ${isOpen ? 'hidden' : ''}`}
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[55] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Catat transaksi cepat"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-card border border-card-border p-5 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-ink">Catat Transaksi</h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-ink-muted hover:text-ink transition p-1 rounded-md hover:bg-surface"
                aria-label="Tutup"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <QuickInput onSuccess={handleSuccess} />
          </div>
        </div>
      )}
    </>
  );
}
