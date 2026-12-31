/**
 * Genuine 1-bit packing for Black & White pages.
 * Input: raw grayscale ImageData (0..255). Output: bit-packed 1-bit rows.
 *
 * Convention: black (0) => bit 1, white (255) => bit 0 (matches PDF ImageMask
 * convention where 1 = paint, 0 = transparent/skip). We pack MSB-first per row.
 */

export interface Packed1Bit {
  width: number;
  height: number;
  bytesPerRow: number;
  data: Uint8Array;
}

export function pack1Bit(gray: ImageData, threshold = 128): Packed1Bit {
  const { width, height } = gray;
  const bytesPerRow = Math.ceil(width / 8);
  const out = new Uint8Array(bytesPerRow * height);
  const src = gray.data;

  for (let y = 0; y < height; y++) {
    const rowBase = y * bytesPerRow;
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const lum = 0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2];
      const isBlack = lum < threshold;
      if (isBlack) {
        const byteIndex = rowBase + (x >> 3);
        const bit = 7 - (x & 7); // MSB first
        out[byteIndex] |= 1 << bit;
      }
    }
  }

  return { width, height, bytesPerRow, data: out };
}
