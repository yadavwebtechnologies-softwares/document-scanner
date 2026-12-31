import type { Quad, Orientation } from './detection';
import type { ScanMode } from './scanMode';
import type { Annotation } from './annotation';

export type PageId = string;

export type PageStatus =
  | 'pending'     // created, not yet processed
  | 'detecting'   // A4 detection running
  | 'processing'  // Color/B&W pipeline running
  | 'ready'       // processed master available
  | 'failed';     // detection or processing failed

export interface PageRecord {
  id: PageId;
  /** Original file/blob the user provided (kept only for re-processing). */
  sourceBlob: Blob;
  sourceWidth: number;
  sourceHeight: number;

  status: PageStatus;
  error?: string;

  /** A4 detection result for this page. */
  quad?: Quad;
  orientation?: Orientation;
  confidence?: number;

  /** Selected scan mode for this page. */
  mode: ScanMode;

  /** Immutable processed master image, once ready. */
  masterBlob?: Blob;
  masterWidth?: number;
  masterHeight?: number;

  /** Per-page annotations. */
  annotations: Annotation[];
}
