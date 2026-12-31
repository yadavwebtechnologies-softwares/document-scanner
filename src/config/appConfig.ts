export const APP_NAME = 'Document Scanner';

/**
 * Runtime feature flags. All defaults match the revised plan:
 * zero storage, no manual controls, no lossy export.
 */
export const FEATURES = {
  annotations: true,
  manualCrop: false,
  lossyExport: false,
  browserStorage: false,
} as const;
