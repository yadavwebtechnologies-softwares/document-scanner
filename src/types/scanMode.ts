export type ScanMode = 'color' | 'bw';

export const SCAN_MODES: readonly ScanMode[] = ['color', 'bw'] as const;

export function isScanMode(v: unknown): v is ScanMode {
  return v === 'color' || v === 'bw';
}
