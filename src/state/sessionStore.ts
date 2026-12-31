import { create } from 'zustand';
import type { PageId, PageRecord, ScanMode, Annotation } from '@/types';
import { SCAN_MODES } from '@/types';
import { clearAllMasters, clearMaster } from './masterImageRegistry';
import { revokeAllObjectUrls } from '@/services/objectUrlRegistry';

let nextId = 1;
function newPageId(): PageId {
  return `p${nextId++}-${Date.now().toString(36)}`;
}

export interface SessionState {
  pages: PageRecord[];
  sessionMode: ScanMode;

  setSessionMode: (mode: ScanMode) => void;
  addPage: (sourceBlob: Blob, width: number, height: number) => PageRecord;
  removePage: (id: PageId) => void;
  reorderPages: (from: number, to: number) => void;

  updatePage: (id: PageId, patch: Partial<PageRecord>) => void;
  setMasterReady: (
    id: PageId,
    blob: Blob,
    width: number,
    height: number,
  ) => void;

  addAnnotation: (id: PageId, a: Annotation) => void;
  updateAnnotation: (id: PageId, annId: string, patch: Partial<Annotation>) => void;
  removeAnnotation: (id: PageId, annId: string) => void;

  reset: () => void;
}

export const useSessionStore = create<SessionState>((set, get) => ({
  pages: [],
  sessionMode: 'color',

  setSessionMode: (mode) => {
    if (!SCAN_MODES.includes(mode)) return;
    set({ sessionMode: mode });
    // Reprocess page modes to match session mode; masters cleared so
    // processing pipeline can regenerate them (wired in the next drop).
    set((s) => ({
      pages: s.pages.map((p) => {
        if (p.mode === mode) return p;
        clearMaster(p.id);
        return { ...p, mode, status: 'pending', masterBlob: undefined, masterWidth: undefined, masterHeight: undefined };
      }),
    }));
  },

  addPage: (sourceBlob, width, height) => {
    const page: PageRecord = {
      id: newPageId(),
      sourceBlob,
      sourceWidth: width,
      sourceHeight: height,
      status: 'pending',
      mode: get().sessionMode,
      annotations: [],
    };
    set((s) => ({ pages: [...s.pages, page] }));
    return page;
  },

  removePage: (id) => {
    clearMaster(id);
    set((s) => ({ pages: s.pages.filter((p) => p.id !== id) }));
  },

  reorderPages: (from, to) => {
    set((s) => {
      if (from === to || from < 0 || to < 0 || from >= s.pages.length || to >= s.pages.length) {
        return s;
      }
      const next = [...s.pages];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return { pages: next };
    });
  },

  updatePage: (id, patch) => {
    set((s) => ({
      pages: s.pages.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  },

  setMasterReady: (id, blob, width, height) => {
    set((s) => ({
      pages: s.pages.map((p) =>
        p.id === id
          ? { ...p, status: 'ready', masterBlob: blob, masterWidth: width, masterHeight: height }
          : p,
      ),
    }));
  },

  addAnnotation: (id, a) => {
    set((s) => ({
      pages: s.pages.map((p) =>
        p.id === id ? { ...p, annotations: [...p.annotations, a] } : p,
      ),
    }));
  },

  updateAnnotation: (id, annId, patch) => {
    set((s) => ({
      pages: s.pages.map((p) =>
        p.id === id
          ? {
              ...p,
              annotations: p.annotations.map((a) =>
                a.id === annId ? ({ ...a, ...patch } as Annotation) : a,
              ),
            }
          : p,
      ),
    }));
  },

  removeAnnotation: (id, annId) => {
    set((s) => ({
      pages: s.pages.map((p) =>
        p.id === id
          ? { ...p, annotations: p.annotations.filter((a) => a.id !== annId) }
          : p,
      ),
    }));
  },

  reset: () => {
    clearAllMasters();
    revokeAllObjectUrls();
    set({ pages: [], sessionMode: 'color' });
  },
}));
