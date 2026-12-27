import { env as workerEnv } from "cloudflare:workers";

import { getInstagramPosts } from "./client";
import { cachedInstagramFeedSchema, type CachedInstagramFeed, type InstagramPost } from "./schemas";

const KV_CACHE_KEY = "behold:posts:v1";
const DEFAULT_TTL_SECONDS = 6 * 60 * 60; // 6 hours (~120 Behold requests/month)
const FAILURE_BACKOFF_MS = 10 * 60 * 1000; // 10 minutes between retries on Behold failure

function getStringEnv(key: string, buildFallback?: string): string | undefined {
  const runtimeValue = (workerEnv as Record<string, unknown>)[key];
  if (typeof runtimeValue === "string" && runtimeValue.trim().length > 0) {
    return runtimeValue.trim();
  }
  return buildFallback?.trim() || undefined;
}

function getCacheTtlSeconds(): number {
  const raw = getStringEnv("INSTAGRAM_CACHE_TTL", import.meta.env.INSTAGRAM_CACHE_TTL);
  if (!raw) return DEFAULT_TTL_SECONDS;

  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed >= 60 ? parsed : DEFAULT_TTL_SECONDS;
}

function getKvNamespace(): KVNamespace | undefined {
  return workerEnv.INSTAGRAM_CACHE;
}

async function readCachedFeed(kv: KVNamespace): Promise<CachedInstagramFeed | null> {
  try {
    const raw = await kv.get(KV_CACHE_KEY, "json");
    if (!raw) return null;

    const result = cachedInstagramFeedSchema.safeParse(raw);
    return result.success ? result.data : null;
  } catch (error) {
    console.warn("[Instagram Feed] Failed to read KV cache:", error);
    return null;
  }
}

async function writeCachedFeed(kv: KVNamespace, payload: CachedInstagramFeed): Promise<void> {
  try {
    await kv.put(KV_CACHE_KEY, JSON.stringify(payload));
  } catch (error) {
    console.warn("[Instagram Feed] Failed to write KV cache:", error);
  }
}

export interface CachedInstagramResult {
  posts: InstagramPost[];
  source: "kv" | "fresh" | "stale" | "fallback";
}

export async function getCachedInstagramPosts(
  fallbackPosts: InstagramPost[] = [],
): Promise<CachedInstagramResult> {
  const feedUrl = getStringEnv("BEHOLD_FEED_URL", import.meta.env.BEHOLD_FEED_URL);
  if (!feedUrl) {
    return { posts: fallbackPosts, source: "fallback" };
  }

  const kv = getKvNamespace();
  const ttlMs = getCacheTtlSeconds() * 1000;
  const now = Date.now();

  const cached = kv ? await readCachedFeed(kv) : null;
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
      await writeCachedFeed(kv, {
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
        await writeCachedFeed(kv, {
          ...matchingCache,
          retryAfter: now + FAILURE_BACKOFF_MS,
        });
      }
      return { posts: matchingCache.posts, source: "stale" };
    }

    return { posts: fallbackPosts, source: "fallback" };
  }
}
