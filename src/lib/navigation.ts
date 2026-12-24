export interface NavSubmenuItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavPageItem {
  title: string;
  url: string;
  navOrder: number;
  submenu: NavSubmenuItem[];
}

export function resolveNavLink(pagePath: string, item: { href: string; external?: boolean }) {
  const isExternal =
    item.external === true || item.href.startsWith("http://") || item.href.startsWith("https://");

  if (isExternal) {
    return { href: item.href, external: true as const };
  }

  if (item.href.startsWith("#")) {
    const normalizedBase = pagePath === "/" ? "" : pagePath.replace(/\/$/, "");
    return { href: `${normalizedBase}/${item.href}`, external: false as const };
  }

  return { href: item.href, external: false as const };
}
