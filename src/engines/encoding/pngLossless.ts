/**
 * Lossless PNG encoding of the processed master image.
 * Canvas `toBlob('image/png')` is lossless — pixel values are preserved exactly.
 *
 * No resizing, no quality parameter, no re-encoding of the base pixels.
 */

export async function encodePngLossless(bitmap: ImageBitmap): Promise<Blob> {
  const { width, height } = bitmap;

  const canvas: OffscreenCanvas | HTMLCanvasElement =
    typeof OffscreenCanvas !== 'undefined'
      ? new OffscreenCanvas(width, height)
      : Object.assign(document.createElement('canvas'), { width, height });

  const ctx = (canvas as OffscreenCanvas).getContext('2d', {
    willReadFrequently: false,
    alpha: false,
  }) as OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D | null;
  if (!ctx) throw new Error('[pngLossless] 2D context unavailable');

  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(bitmap, 0, 0);

  const blob = await canvasToBlob(canvas, 'image/png');
  return blob;
}

function canvasToBlob(
  canvas: OffscreenCanvas | HTMLCanvasElement,
  type: string,
): Promise<Blob> {
  if ('convertToBlob' in canvas) {
    return canvas.convertToBlob({ type });
  }
  return new Promise((resolve, reject) => {
    (canvas as HTMLCanvasElement).toBlob(
      (b) => (b ? resolve(b) : reject(new Error('toBlob failed'))),
      type,
    );
  });
}
