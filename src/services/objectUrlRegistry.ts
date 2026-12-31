/**
 * Tracks all created object URLs so they can be revoked deterministically.
 * Every Blob URL used for previews/thumbnails must go through this registry.
 */

const urls = new Set<string>();

export function createObjectUrl(blob: Blob): string {
  const url = URL.createObjectURL(blob);
  urls.add(url);
  return url;
}

export function revokeObjectUrl(url: string): void {
  if (urls.delete(url)) URL.revokeObjectURL(url);
}

export function revokeAllObjectUrls(): void {
  for (const url of urls) URL.revokeObjectURL(url);
  urls.clear();
}

export function trackedUrlCount(): number {
  return urls.size;
}
