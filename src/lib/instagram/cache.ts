import { env as workerEnv } from "cloudflare:workers";

import { getInstagramPosts } from "./client";
import { cachedInstagramFeedSchema, type CachedInstagramFeed, type InstagramPost } from "./schemas";

const KV_CACHE_KEY_PREFIX = "behold:posts:v1";
const DEFAULT_TTL_SECONDS = 6 * 60 * 60; // 6 hours (~120 Behold requests/month)
const FAILURE_BACKOFF_MS = 10 * 60 * 1000; // 10 minutes between retries on Behold failure

function normalizeFeedUrl(rawUrl: string | undefined): string | undefined {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return undefined;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") {
      console.warn("[Instagram Feed] Ignoring non-HTTPS Behold feed URL.");
      return undefined;
    }
    return parsed.toString();
  } catch {
    console.warn("[Instagram Feed] Ignoring invalid Behold feed URL.");
    return undefined;
  }
}

async function getKvCacheKey(feedUrl: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(feedUrl));
  const hashHex = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 16);
  return `${KV_CACHE_KEY_PREFIX}:${hashHex}`;
}

function resolveCacheTtlSeconds(ttlSeconds?: number): number {
  if (typeof ttlSeconds === "number" && Number.isFinite(ttlSeconds) && ttlSeconds >= 60) {
    return Math.floor(ttlSeconds);
  }
  return DEFAULT_TTL_SECONDS;
}

function getKvNamespace(): KVNamespace | undefined {
  return workerEnv.INSTAGRAM_CACHE;
}

async function readCachedFeed(
  kv: KVNamespace,
  cacheKey: string,
): Promise<CachedInstagramFeed | null> {
  try {
    const raw = await kv.get(cacheKey, "json");
    if (!raw) return null;

    const result = cachedInstagramFeedSchema.safeParse(raw);
    return result.success ? result.data : null;
  } catch (error) {
    console.warn("[Instagram Feed] Failed to read KV cache:", error);
    return null;
  }
}

async function writeCachedFeed(
  kv: KVNamespace,
  cacheKey: string,
  payload: CachedInstagramFeed,
): Promise<void> {
  try {
    await kv.put(cacheKey, JSON.stringify(payload));
  } catch (error) {
    console.warn("[Instagram Feed] Failed to write KV cache:", error);
  }
}

export interface CachedInstagramResult {
  posts: InstagramPost[];
  source: "kv" | "fresh" | "stale" | "fallback";
}

export async function getCachedInstagramPosts(
  rawFeedUrl: string | undefined,
  cacheTtlSeconds?: number,
): Promise<CachedInstagramResult> {
  const feedUrl = normalizeFeedUrl(rawFeedUrl);
  if (!feedUrl) {
    return { posts: [], source: "fallback" };
  }

  const kv = getKvNamespace();
  const cacheKey = kv ? await getKvCacheKey(feedUrl) : "";
  const ttlMs = resolveCacheTtlSeconds(cacheTtlSeconds) * 1000;
  const now = Date.now();

  const cached = kv ? await readCachedFeed(kv, cacheKey) : null;
  const matchingCache = cached && cached.feedUrl === feedUrl ? cached : null;

  if (matchingCache) {
    const isFresh = now - matchingCache.fetchedAt < ttlMs;
    const inBackoff = matchingCache.retryAfter !== undefined && now < matchingCache.retryAfter;

    if (isFresh || inBackoff) {
      return { posts: matchingCache.posts, source: isFresh ? "kv" : "stale" };
    }
  }

  try {
    const posts = await getInstagramPosts(feedUrl);

    if (kv) {
      await writeCachedFeed(kv, cacheKey, {
        feedUrl,
        fetchedAt: now,
        posts,
      });
    }

    return { posts, source: "fresh" };
  } catch (error) {
    console.warn("[Instagram Feed] Failed to refresh Behold feed:", error);

    if (matchingCache) {
      if (kv) {
        await writeCachedFeed(kv, cacheKey, {
          ...matchingCache,
          retryAfter: now + FAILURE_BACKOFF_MS,
        });
      }
      return { posts: matchingCache.posts, source: "stale" };
    }

    return { posts: [], source: "fallback" };
  }
}
