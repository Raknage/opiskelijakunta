import { getEmDashCollection } from "emdash";

import { resolveMediaImageUrl, type EmDashMediaLike } from "@/lib/emdash/images";

import type {
  LoungeDisplayConfig,
  LoungeFitMode,
  LoungeMediaType,
  LoungePlaylist,
  LoungeSlideItem,
  LoungeTransition,
} from "./types";

export const LOUNGE_DISPLAYS_COLLECTION = "lounge_displays";
export const LOUNGE_SLIDES_COLLECTION = "lounge_slides";

const DEFAULT_DURATION_SECONDS = 12;
const MIN_DURATION_SECONDS = 3;
const DEFAULT_POLL_INTERVAL_SECONDS = 60;
const MIN_POLL_INTERVAL_SECONDS = 15;
const DEFAULT_BACKGROUND = "#000000";

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function asOptionalString(value: unknown): string | undefined {
  const s = asString(value);
  return s.length > 0 ? s : undefined;
}

function asPositiveNumber(value: unknown, min: number): number | undefined {
  if (typeof value === "number" && Number.isFinite(value) && value >= min) {
    return value;
  }
  if (typeof value === "string" && value.trim().length > 0) {
    const parsed = Number(value);
    if (Number.isFinite(parsed) && parsed >= min) {
      return parsed;
    }
  }
  return undefined;
}

function asNumber(value: unknown, fallback: number): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim().length > 0) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function asFit(value: unknown): LoungeFitMode | undefined {
  if (value === "contain" || value === "cover") return value;
  return undefined;
}

function asTransition(value: unknown): LoungeTransition {
  if (value === "fade" || value === "slide" || value === "none") return value;
  return "fade";
}

function normalizeDisplaySlug(slug: string): string {
  return slug.trim().toLowerCase();
}

function parseDisplaySlugs(value: unknown): string[] {
  if (Array.isArray(value)) {
    const result: string[] = [];
    for (const item of value) {
      if (typeof item === "string") {
        const normalized = normalizeDisplaySlug(item);
        if (normalized) result.push(normalized);
      } else if (item && typeof item === "object") {
        const record = item as Record<string, unknown>;
        const candidate = asString(record.slug) || asString(record.id) || asString(record.value);
        if (candidate) result.push(normalizeDisplaySlug(candidate));
      }
    }
    return [...new Set(result)];
  }
  if (typeof value === "string" && value.trim().length > 0) {
    return [
      ...new Set(
        value
          .split(",")
          .map((part) => normalizeDisplaySlug(part))
          .filter(Boolean),
      ),
    ];
  }
  return [];
}

interface ExtendedMediaLike extends EmDashMediaLike {
  mimeType?: string | null | undefined;
  mime_type?: string | null | undefined;
  filename?: string | null | undefined;
}

function extractMediaCandidate(data: Record<string, unknown>): {
  url?: string | undefined;
  mimeType?: string | undefined;
} {
  const mediaObjects = [data.media, data.file, data.pdf, data.image];
  for (const candidate of mediaObjects) {
    if (candidate && typeof candidate === "object") {
      const media = candidate as ExtendedMediaLike;
      const url = resolveMediaImageUrl(media);
      if (url) {
        return {
          url,
          mimeType: asOptionalString(media.mimeType) ?? asOptionalString(media.mime_type),
        };
      }
    }
  }

  const directUrl =
    asOptionalString(data.media_url) ??
    asOptionalString(data.pdf_url) ??
    asOptionalString(data.url);
  if (directUrl) {
    return { url: directUrl };
  }

  return {};
}

function detectMediaType(explicit: unknown, url: string, mimeType?: string): LoungeMediaType {
  if (explicit === "pdf" || explicit === "image") return explicit;
  if (mimeType?.toLowerCase().includes("pdf")) return "pdf";
  const cleanUrl = url.split("?")[0]?.split("#")[0]?.toLowerCase() ?? "";
  if (cleanUrl.endsWith(".pdf")) return "pdf";
  return "image";
}

function parseScheduleTimestamp(value: unknown, mode: "start" | "end"): number | undefined {
  if (value instanceof Date && !Number.isNaN(value.valueOf())) {
    return value.valueOf();
  }
  const str = asString(value);
  if (!str) return undefined;

  // Date-only values (YYYY-MM-DD) are inclusive through the full end day
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    const suffix = mode === "start" ? "T00:00:00.000Z" : "T23:59:59.999Z";
    const parsed = Date.parse(`${str}${suffix}`);
    return Number.isNaN(parsed) ? undefined : parsed;
  }

  const parsed = Date.parse(str);
  return Number.isNaN(parsed) ? undefined : parsed;
}

function isSlideActiveAt(slide: LoungeSlideItem, nowMs: number): boolean {
  const startMs = parseScheduleTimestamp(slide.startsAt, "start");
  if (startMs !== undefined && nowMs < startMs) return false;

  const endMs = parseScheduleTimestamp(slide.endsAt, "end");
  if (endMs !== undefined && nowMs > endMs) return false;

  return true;
}

function makeDefaultDisplay(slug: string): LoungeDisplayConfig {
  const normalized = normalizeDisplaySlug(slug) || "1";
  return {
    id: `default-${normalized}`,
    slug: normalized,
    name: `Lounge ${normalized}`,
    sortOrder: 0,
    defaultDuration: DEFAULT_DURATION_SECONDS,
    fit: "contain",
    transition: "fade",
    background: DEFAULT_BACKGROUND,
    pollInterval: DEFAULT_POLL_INTERVAL_SECONDS,
  };
}

function mapRawDisplay(entry: { id: string; data: object }): LoungeDisplayConfig {
  const data = entry.data as Record<string, unknown>;
  const slug = normalizeDisplaySlug(asString(data.slug) || entry.id);

  return {
    id: entry.id,
    slug,
    name: asString(data.name) || asString(data.title) || slug,
    sortOrder: asNumber(data.sort_order, 100),
    defaultDuration:
      asPositiveNumber(data.default_duration, MIN_DURATION_SECONDS) ?? DEFAULT_DURATION_SECONDS,
    fit: asFit(data.fit) ?? "contain",
    transition: asTransition(data.transition),
    background: asOptionalString(data.background) ?? DEFAULT_BACKGROUND,
    pollInterval:
      asPositiveNumber(data.poll_interval, MIN_POLL_INTERVAL_SECONDS) ??
      DEFAULT_POLL_INTERVAL_SECONDS,
  };
}

function mapRawSlide(entry: { id: string; data: object }): LoungeSlideItem | null {
  const data = entry.data as Record<string, unknown>;
  const { url, mimeType } = extractMediaCandidate(data);
  if (!url) return null;

  const displays = parseDisplaySlugs(data.displays);
  const explicitAll = typeof data.all_displays === "boolean" ? data.all_displays : undefined;
  const allDisplays = explicitAll ?? displays.length === 0;

  return {
    id: entry.id,
    title: asString(data.title) || asString(data.name) || entry.id,
    mediaType: detectMediaType(data.media_type, url, mimeType),
    url,
    displays,
    allDisplays,
    duration: asPositiveNumber(data.duration, MIN_DURATION_SECONDS),
    fit: asFit(data.fit),
    background: asOptionalString(data.background),
    sortOrder: asNumber(data.sort_order, 100),
    startsAt: asOptionalString(data.starts_at),
    endsAt: asOptionalString(data.ends_at),
  };
}

function computePlaylistVersion(display: LoungeDisplayConfig, slides: LoungeSlideItem[]): string {
  const payload = JSON.stringify({
    display: {
      slug: display.slug,
      defaultDuration: display.defaultDuration,
      fit: display.fit,
      transition: display.transition,
      background: display.background,
      pollInterval: display.pollInterval,
    },
    slides: slides.map((s) => ({
      id: s.id,
      mediaType: s.mediaType,
      url: s.url,
      duration: s.duration,
      fit: s.fit,
      background: s.background,
      sortOrder: s.sortOrder,
    })),
  });

  // Fast FNV-1a 32-bit hash for change detection
  let hash = 0x811c9dc5;
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

export async function getLoungeDisplays(): Promise<LoungeDisplayConfig[]> {
  try {
    const { entries, error } = await getEmDashCollection(LOUNGE_DISPLAYS_COLLECTION, {
      status: "published",
      limit: 50,
    });
    if (!error && entries.length > 0) {
      return entries
        .map((entry) => mapRawDisplay(entry))
        .sort((a, b) => a.sortOrder - b.sortOrder || a.slug.localeCompare(b.slug));
    }
  } catch (error) {
    console.warn("[TUO Lounge] Failed to load lounge_displays:", error);
  }
  return [];
}

export async function getLoungeSlides(): Promise<LoungeSlideItem[]> {
  try {
    const { entries, error } = await getEmDashCollection(LOUNGE_SLIDES_COLLECTION, {
      status: "published",
      limit: 200,
    });
    if (!error && entries.length > 0) {
      return entries
        .map((entry) => mapRawSlide(entry))
        .filter((item): item is LoungeSlideItem => item !== null)
        .sort((a, b) => a.sortOrder - b.sortOrder || a.title.localeCompare(b.title));
    }
  } catch (error) {
    console.warn("[TUO Lounge] Failed to load lounge_slides:", error);
  }
  return [];
}

export async function getLoungePlaylist(
  requestedScreen?: string,
  now = new Date(),
): Promise<{ playlist: LoungePlaylist | null; availableDisplays: LoungeDisplayConfig[] }> {
  const [displays, allSlides] = await Promise.all([getLoungeDisplays(), getLoungeSlides()]);
  const nowMs = now.valueOf();

  let targetDisplay: LoungeDisplayConfig | undefined;

  if (!requestedScreen) {
    targetDisplay = displays[0] ?? makeDefaultDisplay("1");
  } else {
    const normalized = normalizeDisplaySlug(requestedScreen);
    targetDisplay = displays.find((d) => d.slug === normalized);

    if (!targetDisplay) {
      const hasExplicitSlides = allSlides.some((s) => s.displays.includes(normalized));
      if (hasExplicitSlides || displays.length === 0) {
        targetDisplay = makeDefaultDisplay(normalized);
      } else {
        return { playlist: null, availableDisplays: displays };
      }
    }
  }

  const targetSlug = targetDisplay.slug;
  const activeSlides = allSlides.filter((slide) => {
    const matchesDisplay = slide.allDisplays || slide.displays.includes(targetSlug);
    return matchesDisplay && isSlideActiveAt(slide, nowMs);
  });

  const playlist: LoungePlaylist = {
    display: targetDisplay,
    slides: activeSlides,
    version: computePlaylistVersion(targetDisplay, activeSlides),
    generatedAt: now.toISOString(),
  };

  return { playlist, availableDisplays: displays };
}
