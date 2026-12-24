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

export function resolveMediaImageUrl(
  media?: { src?: string | null; previewUrl?: string | null } | null,
  fallbackUrl?: string | null,
): string | undefined {
  const fromMedia = media?.src?.trim() || media?.previewUrl?.trim();
  if (fromMedia) return fromMedia;
  const fromFallback = fallbackUrl?.trim();
  return fromFallback && fromFallback.length > 0 ? fromFallback : undefined;
}
