import type { SvgMarkName } from '@/types';

/**
 * Built-in SVG marks rendered onto the canvas at composite time.
 * Returned as inline SVG strings (24x24 viewBox) so they can be rasterized
 * via data URL and drawn with `drawImage`.
 */

const SVG_HEADER = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">`;

const MARK_BODY: Record<SvgMarkName, string> = {
  tick: `<polyline points="4 12 10 18 20 6"/>`,
  cross: `<line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/>`,
  circle: `<circle cx="12" cy="12" r="9"/>`,
  'circle-tick': `<circle cx="12" cy="12" r="9"/><polyline points="8 12 11 15 16 9"/>`,
  underline: `<line x1="3" y1="18" x2="21" y2="18"/>`,
  arrow: `<line x1="4" y1="12" x2="20" y2="12"/><polyline points="14 6 20 12 14 18"/>`,
};

export function svgMarkToDataUrl(mark: SvgMarkName, color: string): string {
  const svg = `${SVG_HEADER.replace('currentColor', color)}${MARK_BODY[mark]}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const SVG_MARK_LABELS: Record<SvgMarkName, string> = {
  tick: 'Tick',
  cross: 'Cross',
  circle: 'Circle',
  'circle-tick': 'Correct (circle-tick)',
  underline: 'Underline',
  arrow: 'Arrow',
};

export const SVG_MARK_NAMES: SvgMarkName[] = [
  'tick',
  'cross',
  'circle',
  'circle-tick',
  'underline',
  'arrow',
];
