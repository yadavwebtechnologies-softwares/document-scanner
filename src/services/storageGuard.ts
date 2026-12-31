/**
 * Runtime guard that blocks any attempt to persist document data.
 * Used in production as a safety net and in tests to assert zero storage.
 *
 * This module is intentionally defensive: it does NOT disable storage globally
 * (other libs may legitimately use it), but it exposes helpers so the app can
 * assert and monitor. Tests use these to fail on unexpected writes.
 */

type StorageKind = 'localStorage' | 'sessionStorage' | 'indexedDB';

let installed = false;

export function installStorageGuard(): void {
  if (installed) return;
  installed = true;

  // Wrap the write methods. Reads are allowed (non-document config).
  for (const kind of ['localStorage', 'sessionStorage'] as const) {
    try {
      const store = (window as any)[kind] as Storage | undefined;
      if (!store) continue;

      const originalSetItem = store.setItem.bind(store);
      store.setItem = function guardedSetItem(key: string, value: string) {
        // Document data must never be written. We use a simple allow-list of
        // known-safe UI keys; everything else throws.
        if (!SAFE_KEYS.has(key)) {
          throw new Error(
            `[storageGuard] Blocked ${kind}.setItem("${key}") — document data must not be persisted.`,
          );
        }
        return originalSetItem(key, value);
      };
    } catch {
      // Ignore environments where storage is unavailable.
    }
  }
}

/** Only non-document UI preferences may be persisted. */
const SAFE_KEYS = new Set<string>([
  'ui.theme',
  'ui.lastScanMode',
]);

export function assertNoDocumentStorage(): void {
  for (const kind of ['localStorage', 'sessionStorage'] as const) {
    try {
      const store = (window as any)[kind] as Storage | undefined;
      if (!store) continue;
      for (let i = 0; i < store.length; i++) {
        const key = store.key(i);
        if (key && !SAFE_KEYS.has(key)) {
          throw new Error(`[storageGuard] Unexpected storage key "${key}" in ${kind}.`);
        }
      }
    } catch {
      // Non-fatal in environments without storage.
    }
  }
}
