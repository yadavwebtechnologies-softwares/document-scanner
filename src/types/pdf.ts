export interface PdfBuildResult {
  /** The actual generated PDF blob. */
  blob: Blob;
  /** Exact byte size of the blob (never estimated). */
  byteSize: number;
  pageCount: number;
}

export type EncoderKind =
  | 'png-lossless'      // PNG for image export
  | 'flate-color'       // PDF: Flate raw RGB
  | 'flate-gray'        // PDF: Flate raw grayscale
  | 'flate-1bit'        // PDF: 1-bit Flate
  | 'ccitt-g4';         // PDF: CCITT Group 4 (B&W pages)
