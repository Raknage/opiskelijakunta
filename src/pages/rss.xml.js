import rss from "@astrojs/rss";

import { getBlogPostPath, getUi } from "@/i18n";
import { blogPostToPlainDescription, getBlogPosts } from "@/lib/emdash/content";

export async function GET(context) {
  const ui = getUi("fi");
  const posts = await getBlogPosts("fi");
  context.cache.set({
    maxAge: 3600,
    swr: 86400,
    tags: ["posts"],
  });
  return rss({
    title: ui.siteTitle,
    description: ui.siteDescription,
    site: context.site ?? context.url.origin,
    items: posts.map((post) => ({
      title: post.title,
      pubDate: post.date,
      link: `${getBlogPostPath("fi", post.slug)}/`,
      description: blogPostToPlainDescription(post),
      ...(post.htmlContent ? { content: post.htmlContent } : {}),
    })),
  });
}
