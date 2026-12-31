export interface Point {
  x: number;
  y: number;
}

/** Corners ordered: top-left, top-right, bottom-right, bottom-left. */
export type Quad = [Point, Point, Point, Point];

export type Orientation = 'portrait' | 'landscape';

export type DetectionFailureReason =
  | 'no-candidate'
  | 'low-confidence'
  | 'degenerate'
  | 'aspect-ratio-out-of-range';

export interface DetectionSuccess {
  ok: true;
  corners: Quad;
  confidence: number;
  orientation: Orientation;
  areaRatio: number;
}

export interface DetectionFailure {
  ok: false;
  reason: DetectionFailureReason;
  bestConfidence: number;
}

export type DetectionResult = DetectionSuccess | DetectionFailure;
