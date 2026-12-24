import { file } from "astro/loaders";
import { defineCollection } from "astro:content";

import { beholdPostsLoader } from "./lib/instagram/loaders";
import { instagramPostSchema } from "./lib/instagram/schemas";
import { createPartnersSchema, peopleSchema } from "./lib/schemas";
import { wpPostsLoader } from "./lib/wordpress/loaders";
import { postSchema } from "./lib/wordpress/schemas";

export const collections = {
  posts: defineCollection({
    loader: wpPostsLoader(),
    schema: postSchema,
  }),
  instagram: defineCollection({
    loader: beholdPostsLoader(),
    schema: instagramPostSchema,
  }),
  people: defineCollection({
    loader: file("src/content/people.yml"),
    schema: peopleSchema,
  }),
  partners: defineCollection({
    loader: file("src/content/kumppanit.yml"),
    schema: ({ image }) => createPartnersSchema(image),
  }),
};
