import rss from "@astrojs/rss";

import { getBlogPostPath, getUi } from "@/i18n";
import { blogPostToPlainDescription, getBlogPosts } from "@/lib/emdash/content";

export async function GET(context) {
  const ui = getUi("en");
  const posts = await getBlogPosts("en");
  return rss({
    title: ui.siteTitle,
    description: ui.siteDescription,
    site: context.site ?? context.url.origin,
    items: posts.map((post) => ({
      title: post.title,
      pubDate: post.date,
      link: `${getBlogPostPath("en", post.slug)}/`,
      description: blogPostToPlainDescription(post),
      ...(post.htmlContent ? { content: post.htmlContent } : {}),
    })),
  });
}
