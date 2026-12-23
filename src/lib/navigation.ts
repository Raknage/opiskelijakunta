import type { PagePropsOutput } from "@/schemas";

export type SubmenuItem = PagePropsOutput["submenu"][number];

export function resolveSubmenuLink(pagePath: string, item: SubmenuItem) {
  const normalizedBase = pagePath.startsWith("/") ? pagePath : `/${pagePath}`;
  if ("id" in item) {
    return { href: `${normalizedBase}/${item.id}`, external: false as const };
  }
  return { href: item.url, external: true as const };
}
