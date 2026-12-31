/**
 * Per-pixel integrity checksum. Used by lossless export verification
 * (see engines/pdf/verifyLossless.ts in the next drop).
 *
 * Returns a hex string over the raw RGBA bytes. Same bytes => same hash.
 */

export async function pixelChecksumFromBlob(blob: Blob): Promise<{
  width: number;
  height: number;
  hash: string;
}> {
  const bitmap = await createImageBitmap(blob);
  try {
    const { width, height } = bitmap;
    const canvas = typeof OffscreenCanvas !== 'undefined'
      ? new OffscreenCanvas(width, height)
      : Object.assign(document.createElement('canvas'), { width, height });

    const ctx = (canvas as OffscreenCanvas).getContext('2d', { willReadFrequently: true }) as
      | OffscreenCanvasRenderingContext2D
      | CanvasRenderingContext2D
      | null;
    if (!ctx) throw new Error('2D context unavailable');

    ctx.drawImage(bitmap, 0, 0);
    const { data } = ctx.getImageData(0, 0, width, height);
    const hash = await sha256Hex(data);
    return { width, height, hash };
  } finally {
    bitmap.close();
  }
}

async function sha256Hex(bytes: Uint8ClampedArray): Promise<string> {
  // Web Crypto prefers ArrayBuffer/Uint8Array.
  const view = new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const digest = await crypto.subtle.digest('SHA-256', view);
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
