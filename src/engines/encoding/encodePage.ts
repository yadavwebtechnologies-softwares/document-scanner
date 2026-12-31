import type { ScanMode } from '@/types';
import { allowedEncodersFor, assertEncoderAllowed } from './encodePolicy';
import { encodePngLossless } from './pngLossless';

/**
 * The single entry point for encoding a page for export.
 * It consults encodePolicy and rejects anything not on the allow-list.
 */

export interface EncodeResult {
  kind: 'png-lossless';
  blob: Blob;
  width: number;
  height: number;
}

export async function encodePageLossless(
  master: ImageBitmap,
  mode: ScanMode,
): Promise<EncodeResult> {
  const allowed = allowedEncodersFor(mode);
  // PNG is always allowed as a lossless fallback.
  assertEncoderAllowed(mode, 'png-lossless');

  if (!allowed.includes('png-lossless')) {
    throw new Error('[encodePage] No lossless encoder available for mode');
  }

  const blob = await encodePngLossless(master);
  return {
    kind: 'png-lossless',
    blob,
    width: master.width,
    height: master.height,
  };
}
