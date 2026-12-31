/**
 * Annotation model. Annotations are stored per page as normalized
 * coordinates (0..1) so they render identically at any output resolution.
 *
 * They are composited onto the master image *before* the lossless encode step,
 * preserving the lossless export guarantee end-to-end.
 */

export type AnnotationId = string;

export type SvgMarkName =
  | 'tick'          // ✓
  | 'cross'         // ✗
  | 'circle'        // ○
  | 'circle-tick'   // ✓ inside ○ (the "correct" mark)
  | 'underline'     // ────
  | 'arrow';        // →

export interface AnnotationBase {
  id: AnnotationId;
  /** Normalized position of the annotation's anchor point (0..1). */
  x: number;
  y: number;
  /** Size relative to page width (0..1). */
  size: number;
  /** Rotation in degrees. */
  rotation?: number;
  /** 0..1 */
  opacity?: number;
}

export interface TextAnnotation extends AnnotationBase {
  kind: 'text';
  text: string;
  color: string;
  fontWeight?: 'normal' | 'bold';
  fontFamily?: string;
}

export interface EmojiAnnotation extends AnnotationBase {
  kind: 'emoji';
  emoji: string;
}

export interface SvgAnnotation extends AnnotationBase {
  kind: 'svg';
  mark: SvgMarkName;
  color: string;
  strokeWidth?: number; // relative to size
}

export type Annotation = TextAnnotation | EmojiAnnotation | SvgAnnotation;

export type AnnotationKind = Annotation['kind'];
