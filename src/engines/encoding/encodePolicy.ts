import type { ScanMode } from '@/types';
import type { EncoderKind } from '@/types';

/**
 * Single source of truth for which encoders are allowed for the final export.
 *
 * The critical requirement forbids lossy encoding, downsampling, and quality
 * reduction. This module is the structural enforcement point: the export path
 * may only obtain an encoder from `encoderFor()` below, and JPEG/WebP are
 * intentionally absent.
 */

const ALLOWED: Record<ScanMode, readonly EncoderKind[]> = {
  color: ['flate-color', 'png-lossless'],
  bw: ['flate-1bit', 'ccitt-g4', 'png-lossless'],
};

export function allowedEncodersFor(mode: ScanMode): readonly EncoderKind[] {
  return ALLOWED[mode];
}

export function assertEncoderAllowed(mode: ScanMode, kind: EncoderKind): void {
  if (!ALLOWED[mode].includes(kind)) {
    throw new Error(
      `[encodePolicy] Encoder "${kind}" is not allowed for scan mode "${mode}". ` +
      `Lossy encoders are forbidden for the final export.`,
    );
  }
}

/** Explicitly absent encoders — do not add these back. */
export const FORBIDDEN_ENCODERS = ['jpeg', 'webp-lossy', 'avif'] as const;
