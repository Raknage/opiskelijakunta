import { defineCollection } from "astro:content";

import { beholdPostsLoader } from "./lib/instagram/loaders";
import { instagramPostSchema } from "./lib/instagram/schemas";

export const collections = {
  instagram: defineCollection({
    loader: beholdPostsLoader(),
    schema: instagramPostSchema,
  }),
};
