import type { Annotation } from '@/types';
import { svgMarkToDataUrl } from './svgMarks';

/**
 * Composites annotations onto a canvas, in page pixel coordinates.
 * Called during export, right before the lossless encode step.
 */

export async function renderAnnotationsOnCanvas(
  canvas: OffscreenCanvas | HTMLCanvasElement,
  annotations: Annotation[],
): Promise<void> {
  const ctx = (canvas as OffscreenCanvas).getContext('2d') as
    | OffscreenCanvasRenderingContext2D
    | CanvasRenderingContext2D
    | null;
  if (!ctx) throw new Error('[renderAnnotations] 2D context unavailable');

  const W = 'width' in canvas ? canvas.width : 0;
  const H = 'height' in canvas ? canvas.height : 0;
  if (!W || !H) return;

  for (const a of annotations) {
    ctx.save();
    ctx.globalAlpha = a.opacity ?? 1;
    const px = a.x * W;
    const py = a.y * H;
    const sizePx = a.size * W;
    ctx.translate(px, py);
    if (a.rotation) ctx.rotate((a.rotation * Math.PI) / 180);

    if (a.kind === 'text') {
      ctx.font = `${a.fontWeight ?? 'bold'} ${sizePx}px ${a.fontFamily ?? 'system-ui, sans-serif'}`;
      ctx.fillStyle = a.color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(a.text, 0, 0);
    } else if (a.kind === 'emoji') {
      ctx.font = `${sizePx}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(a.emoji, 0, 0);
    } else {
      // SVG mark
      const url = svgMarkToDataUrl(a.mark, a.color);
      const img = await loadSvgImage(url);
      ctx.drawImage(img, -sizePx / 2, -sizePx / 2, sizePx, sizePx);
    }

    ctx.restore();
  }
}

let svgCache = new Map<string, HTMLImageElement>();

function loadSvgImage(url: string): Promise<HTMLImageElement> {
  const cached = svgCache.get(url);
  if (cached) return Promise.resolve(cached);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      svgCache.set(url, img);
      resolve(img);
    };
    img.onerror = () => reject(new Error('[renderAnnotations] SVG load failed'));
    img.src = url;
  });
}
