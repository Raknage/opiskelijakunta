import type { Loader } from "astro/loaders";

import { getInstagramPosts } from "./client";

export function beholdPostsLoader() {
  return {
    name: "BeholdInstagramPosts",
    load: async (ctx) => {
      ctx.logger.label = "Instagram Feed";

      const feedUrl = import.meta.env.BEHOLD_FEED_URL?.trim();
      if (!feedUrl) {
        ctx.logger.warn(
          "BEHOLD_FEED_URL is not set — skipping Instagram feed sync (showing fallback CTA).",
        );
        ctx.store.clear();
        return;
      }

      ctx.logger.info("Fetching posts from Behold");

      let posts;
      try {
        posts = await getInstagramPosts(feedUrl);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        ctx.logger.warn(`Failed to fetch Behold feed (${message}); keeping cached posts.`);
        return;
      }

      const fetchedIds = new Set(posts.map((post) => post.id));

      for (const existingId of ctx.store.keys()) {
        if (!fetchedIds.has(existingId)) {
          ctx.store.delete(existingId);
        }
      }

      for (const post of posts) {
        const id = post.id;
        const data = await ctx.parseData({
          id,
          data: post,
        });

        ctx.store.set({
          id,
          data,
          digest: ctx.generateDigest(data),
        });
      }

      ctx.logger.info(`Synced ${posts.length} Instagram posts`);
    },
  } satisfies Loader;
}
