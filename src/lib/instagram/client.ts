import { beholdFeedResponseSchema, type BeholdSize, type InstagramPost } from "./schemas";

export async function getInstagramPosts(
  feedUrl: string | undefined = import.meta.env.BEHOLD_FEED_URL,
): Promise<InstagramPost[]> {
  if (!feedUrl) {
    return [];
  }

  const res = await fetch(feedUrl, {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Behold feed error: ${res.status} ${res.statusText}`);
  }

  const json: unknown = await res.json();
  const parsed = beholdFeedResponseSchema.parse(json);

  return Array.isArray(parsed) ? parsed : parsed.posts;
}

export interface InstagramImageProps {
  src: string;
  srcset?: string;
  width?: number;
  height?: number;
}

export function getInstagramImageProps(post: InstagramPost): InstagramImageProps {
  const sizeEntries = [
    post.sizes?.small,
    post.sizes?.medium,
    post.sizes?.large,
    post.sizes?.full,
  ].filter((size): size is BeholdSize => Boolean(size));

  const preferred = post.sizes?.medium ?? post.sizes?.large ?? sizeEntries[0];

  if (preferred) {
    const srcset = sizeEntries.map((size) => `${size.mediaUrl} ${size.width}w`).join(", ");

    return {
      src: preferred.mediaUrl,
      srcset,
      width: preferred.width,
      height: preferred.height,
    };
  }

  return {
    src: post.thumbnailUrl ?? post.mediaUrl,
  };
}
