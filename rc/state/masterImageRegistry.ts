import type { PageId } from '@/types';

/**
 * Immutable store of processed master images per page.
 *
 * Once a master is stored for a page, it cannot be overwritten. This prevents
 * accidental re-encoding or downsampling downstream (e.g. during export or
 * annotation compositing). To change the master, the page must be explicitly
 * re-processed, which clears the old master first.
 */

export interface MasterImage {
  pageId: PageId;
  blob: Blob;
  width: number;
  height: number;
}

const masters = new Map<PageId, MasterImage>();

export function setMaster(master: MasterImage): void {
  if (masters.has(master.pageId)) {
    throw new Error(
      `[masterImageRegistry] Master already exists for page "${master.pageId}". ` +
      `Call clearMaster() before replacing.`,
    );
  }
  masters.set(master.pageId, master);
}

export function getMaster(pageId: PageId): MasterImage | undefined {
  return masters.get(pageId);
}

export function clearMaster(pageId: PageId): void {
  masters.delete(pageId);
}

export function clearAllMasters(): void {
  masters.clear();
}

export function listMasters(): MasterImage[] {
  return [...masters.values()];
}
