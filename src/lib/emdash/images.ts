const OPTIMIZABLE_IMAGE_HOSTS = new Set(["opiskelijakunta.net", "cms.raknage.com"]);

export function isOptimizableRemoteImage(src: string): boolean {
  try {
    const parsed = new URL(src);
    return (
      (parsed.protocol === "https:" || parsed.protocol === "http:") &&
      OPTIMIZABLE_IMAGE_HOSTS.has(parsed.hostname)
    );
  } catch {
    return false;
  }
}

export interface EmDashMediaLike {
  src?: string | null | undefined;
  url?: string | null | undefined;
  previewUrl?: string | null | undefined;
  meta?:
    | {
        storageKey?: string | null | undefined;
      }
    | null
    | undefined;
}

export function resolveMediaImageUrl(
  media?: EmDashMediaLike | null,
  fallbackUrl?: string | null,
): string | undefined {
  const fromMedia = media?.src?.trim() || media?.url?.trim() || media?.previewUrl?.trim();
  if (fromMedia) return fromMedia;

  const storageKey = media?.meta?.storageKey?.trim();
  if (storageKey) {
    return `/_emdash/api/media/file/${storageKey}`;
  }

  const fromFallback = fallbackUrl?.trim();
  return fromFallback && fromFallback.length > 0 ? fromFallback : undefined;
}
