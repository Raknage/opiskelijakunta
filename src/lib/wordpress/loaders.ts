import type { Loader } from "astro/loaders";

import { getPages, getPosts, getPrimaryMenu } from "./client";

function getWpGraphqlUrl(): string | undefined {
  const url = import.meta.env.WPGRAPHQL_URL?.trim();
  return url && url.length > 0 ? url : undefined;
}

export function wpPostsLoader() {
  return {
    name: "WPPosts",
    load: async (ctx) => {
      ctx.logger.label = "Wordpress Posts";

      if (!getWpGraphqlUrl()) {
        ctx.logger.warn("WPGRAPHQL_URL is not set — skipping WordPress posts sync.");
        ctx.store.clear();
        return;
      }

      ctx.logger.info("Getting posts");

      let postData;
      try {
        postData = await getPosts();
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        ctx.logger.warn(`Failed to fetch WordPress posts (${message}); keeping cached posts.`);
        return;
      }

      const fetchedIds = new Set(postData.map((post) => post.id));

      for (const existingId of ctx.store.keys()) {
        if (!fetchedIds.has(existingId)) {
          ctx.store.delete(existingId);
        }
      }

      for (const post of postData) {
        const id = post.id;
        const data = await ctx.parseData({
          id,
          data: post,
        });
        ctx.logger.info(`Post "${post.slug}" parsed`);

        ctx.store.set({
          id,
          data,
          digest: ctx.generateDigest(data),
        });
      }
    },
  } satisfies Loader;
}

export function wpPagesLoader() {
  return {
    name: "WPPages",
    load: async (ctx) => {
      ctx.logger.label = "Wordpress Pages";

      if (!getWpGraphqlUrl()) {
        ctx.logger.warn("WPGRAPHQL_URL is not set — skipping WordPress pages sync.");
        ctx.store.clear();
        return;
      }

      ctx.logger.info("Getting pages");

      let pageData;
      try {
        pageData = await getPages();
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        ctx.logger.warn(`Failed to fetch WordPress pages (${message}); keeping cached pages.`);
        return;
      }

      ctx.store.clear();
      ctx.logger.info("DataStore cleared");

      for (const page of pageData) {
        const id = page.node.id;
        const data = await ctx.parseData({
          id,
          data: page,
        });
        ctx.logger.info(`Page "${page.node.slug}" parsed`);

        ctx.store.set({
          id,
          data,
          digest: ctx.generateDigest(data),
        });
      }
    },
  } satisfies Loader;
}

export function wpMenuLoader() {
  return {
    name: "WPMenu",
    load: async (ctx) => {
      ctx.logger.label = "Wordpress Menu";

      if (!getWpGraphqlUrl()) {
        ctx.logger.warn("WPGRAPHQL_URL is not set — skipping WordPress menu sync.");
        ctx.store.clear();
        return;
      }

      ctx.logger.info("Getting menu");

      let menuData;
      try {
        menuData = await getPrimaryMenu();
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        ctx.logger.warn(`Failed to fetch WordPress menu (${message}); keeping cached menu.`);
        return;
      }

      ctx.store.clear();
      ctx.logger.info("DataStore cleared");

      for (const menu of menuData) {
        const id = menu.node.id;
        const data = await ctx.parseData({
          id,
          data: menu,
        });
        ctx.logger.info(`Menu "${menu.node.label}" parsed`);

        ctx.store.set({
          id,
          data,
          digest: ctx.generateDigest(data),
        });
      }
    },
  } satisfies Loader;
}
