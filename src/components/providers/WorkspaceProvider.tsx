'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useSession } from 'next-auth/react';
import { fetchWorkspaces, createWorkspace } from '@/lib/api';
import { toast } from 'sonner';

interface Workspace {
  id: string;
  name: string;
  type: 'personal' | 'family' | 'business';
  role: string;
}

interface WorkspaceContextType {
  workspaces: Workspace[];
  currentWorkspace: Workspace | null;
  switchWorkspace: (id: string) => void;
  addWorkspace: (name: string, type: string) => Promise<void>;
  loading: boolean;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const { status } = useSession();
  const [loading, setLoading] = useState(true);

  const loadWorkspaces = async () => {
    try {
      const data = await fetchWorkspaces();
      setWorkspaces(data);
      
      const savedId = localStorage.getItem('ganakara-workspace-id');
      if (savedId && data.some((w: Workspace) => w.id === savedId)) {
        setCurrentId(savedId);
      } else if (data.length > 0) {
        setCurrentId(data[0].id);
        localStorage.setItem('ganakara-workspace-id', data[0].id);
      } else {
        // If no workspaces, clear any stale ID
        localStorage.removeItem('ganakara-workspace-id');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  if (status === 'loading') return;
  const timer = setTimeout(() => {
    if (status !== 'authenticated') {
      setWorkspaces([]);
      setCurrentId(null);
      setLoading(false);
      return;
    }
    loadWorkspaces();
  }, 0);
  return () => clearTimeout(timer);
}, [status]);

  const switchWorkspace = (id: string) => {
    if (id === currentId) return;
    setCurrentId(id);
    localStorage.setItem('ganakara-workspace-id', id);
    // Hard reload to re-trigger all useEffect data fetches
    window.location.reload();
  };

  const addWorkspace = async (name: string, type: string) => {
    try {
      const newWs = await createWorkspace({ name, type });
      await loadWorkspaces(); // Refresh list
      switchWorkspace(newWs.id);
      toast.success('Workspace berhasil dibuat');
    } catch (err) {
      toast.error('Gagal membuat workspace');
      throw err;
    }
  };

  const currentWorkspace = workspaces.find(w => w.id === currentId) || null;

  return (
    <WorkspaceContext.Provider value={{ workspaces, currentWorkspace, switchWorkspace, addWorkspace, loading }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export const useWorkspace = () => {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used within WorkspaceProvider');
  return ctx;
};
