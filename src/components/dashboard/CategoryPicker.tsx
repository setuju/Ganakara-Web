'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { getCategoryOptions, searchCategories, type TransactionFlow } from '@/lib/category-emoji';

interface CategoryPickerProps {
  flow: TransactionFlow;
  onSelect: (categoryKey: string) => void;
}

export function CategoryPicker({ flow, onSelect }: CategoryPickerProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const groups = getCategoryOptions(flow);
  const searchResults = searchQuery.trim() ? searchCategories(searchQuery, flow) : null;

  return (
    <div className="flex flex-col gap-3">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari kategori (cth: kopi, bensin, gaji)..."
          className="w-full rounded-xl border border-surface-border bg-surface py-2 pl-9 pr-4 text-sm text-ink focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
        />
      </div>

      <div className="max-h-[300px] overflow-y-auto pr-1">
        {searchResults ? (
          // Tampilan Hasil Pencarian
          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Hasil Pencarian ({searchResults.length})
            </h4>
            {searchResults.length === 0 ? (
              <p className="text-sm text-slate-500">Kategori tidak ditemukan.</p>
            ) : (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {searchResults.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onSelect(item.key)}
                    style={{ backgroundColor: item.bgColor, color: item.color }}
                    className="flex flex-col items-center justify-center rounded-xl p-2 text-center text-xs font-medium transition hover:opacity-90"
                  >
                    <span className="text-xl">{item.emoji}</span>
                    <span className="mt-1 line-clamp-1 w-full">{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          // Tampilan Grup Kategori
          groups.map((group) => (
            <div key={group.key} className="mb-4">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <span>{group.emoji}</span>
                <span>{group.label}</span>
              </h4>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {group.items.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onSelect(item.key)}
                    style={{ backgroundColor: item.bgColor, color: item.color }}
                    className="flex flex-col items-center justify-center rounded-xl p-2 text-center text-xs font-medium transition hover:opacity-90"
                  >
                    <span className="text-xl">{item.emoji}</span>
                    <span className="mt-1 line-clamp-1 w-full">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
