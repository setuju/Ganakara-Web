'use client';
import { useState } from 'react';
import { useWorkspace } from '@/components/providers/WorkspaceProvider';
import { useTranslations } from 'next-intl';
import { Building2, ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export function WorkspaceSwitcher() {
  const { workspaces, currentWorkspace, switchWorkspace } = useWorkspace();
  const t = useTranslations('Workspace');
  const [isOpen, setIsOpen] = useState(false);

  if (!currentWorkspace) return null;

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-lg border border-card-border bg-card px-3 py-1.5 text-sm font-medium text-ink hover:bg-surface transition-colors"
      >
        <Building2 className="h-4 w-4 text-brand" />
        <span className="truncate max-w-[100px]">{currentWorkspace.name}</span>
        <ChevronDown className="h-3 w-3 text-ink-muted" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-56 z-50 rounded-xl border border-card-border bg-card shadow-lg py-1">
            <div className="px-3 py-2 text-xs font-semibold text-ink-muted uppercase tracking-wider border-b border-card-border mb-1">
              {t('switch')}
            </div>
            {workspaces.map(w => (
              <button
                key={w.id}
                onClick={() => { switchWorkspace(w.id); setIsOpen(false); }}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2 text-sm text-left hover:bg-surface transition-colors",
                  w.id === currentWorkspace.id ? "text-brand font-bold" : "text-ink"
                )}
              >
                <span className="truncate">{w.name}</span>
                {w.id === currentWorkspace.id && <Check className="h-4 w-4" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
