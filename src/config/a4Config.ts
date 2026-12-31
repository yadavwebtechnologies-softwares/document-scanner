/** A4 in millimeters. */
export const A4_PORTRAIT_MM = { width: 210, height: 297 } as const;
export const A4_LANDSCAPE_MM = { width: 297, height: 210 } as const;

/** A4 ratio, portrait. */
export const A4_RATIO = A4_PORTRAIT_MM.width / A4_PORTRAIT_MM.height;

/** Tolerance band used by detection scoring. */
export const A4_RATIO_TOLERANCE = 0.18;

/** PDF points (72 dpi). */
export const A4_PORTRAIT_PT = { width: 595.28, height: 841.89 } as const;
export const A4_LANDSCAPE_PT = { width: 841.89, height: 595.28 } as const;

/**
 * Target pixel size for processed master images, per orientation.
 * 300 DPI matches typical print quality without upscaling.
 * We never upsample: if the source's warped size is smaller, we keep it.
 */
export const A4_MASTER_DPI = 300;
