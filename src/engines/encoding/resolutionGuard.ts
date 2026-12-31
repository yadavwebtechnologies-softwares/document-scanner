/**
 * Enforces that the exported image has the same pixel dimensions as the
 * processed master. No downsampling, no upsampling, no resize.
 */

export interface DimensionSet {
  width: number;
  height: number;
}

export function assertNoResampling(master: DimensionSet, output: DimensionSet): void {
  if (master.width !== output.width || master.height !== output.height) {
    throw new Error(
      `[resolutionGuard] Export dimensions ${output.width}x${output.height} ` +
      `do not match master ${master.width}x${master.height}. ` +
      `Resampling is forbidden for the final export.`,
    );
  }
}

/**
 * The export pipeline calls this before any encode step. If it ever throws,
 * the export must abort (not proceed with downsampling).
 */
export function guardExportDimensions(
  master: DimensionSet,
  output: DimensionSet,
): void {
  assertNoResampling(master, output);
}
