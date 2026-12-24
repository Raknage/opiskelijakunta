import { z } from "astro/zod";

export const beholdSizeSchema = z.object({
  mediaUrl: z.url(),
  width: z.number(),
  height: z.number(),
});

export const instagramPostSchema = z.object({
  id: z.string(),
  permalink: z.url(),
  mediaType: z.enum(["IMAGE", "VIDEO", "CAROUSEL_ALBUM"]),
  isReel: z.boolean().nullish(),
  mediaUrl: z.url(),
  thumbnailUrl: z.url().nullish(),
  caption: z.string().nullish(),
  prunedCaption: z.string().nullish(),
  timestamp: z.coerce.date(),
  sizes: z
    .object({
      small: beholdSizeSchema.nullish(),
      medium: beholdSizeSchema.nullish(),
      large: beholdSizeSchema.nullish(),
      full: beholdSizeSchema.nullish(),
    })
    .nullish(),
});

export const beholdFeedResponseSchema = z.union([
  z.object({
    username: z.string().nullish(),
    biography: z.string().nullish(),
    profilePictureUrl: z.string().nullish(),
    posts: z.array(instagramPostSchema),
  }),
  z.array(instagramPostSchema),
]);

export const cachedInstagramFeedSchema = z.object({
  feedUrl: z.url(),
  fetchedAt: z.number(),
  retryAfter: z.number().optional(),
  posts: z.array(instagramPostSchema),
});

export type BeholdSize = z.infer<typeof beholdSizeSchema>;
export type InstagramPost = z.infer<typeof instagramPostSchema>;
export type CachedInstagramFeed = z.infer<typeof cachedInstagramFeedSchema>;
