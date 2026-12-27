export const LOCALES = ["fi", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "fi";

export type PageKey =
  | "home"
  | "student-union"
  | "membership"
  | "news"
  | "advocacy"
  | "services"
  | "contact"
  | "faq"
  | "blog"
  | "privacy-policy";

export const PAGE_SLUGS: Record<PageKey, Record<Locale, string>> = {
  home: { fi: "etusivu", en: "home" },
  "student-union": { fi: "opiskelijakunta", en: "student-union" },
  membership: { fi: "jasenyys", en: "membership" },
  news: { fi: "ajankohtaista", en: "news" },
  advocacy: { fi: "edunvalvonta", en: "advocacy" },
  services: { fi: "palvelut", en: "services" },
  contact: { fi: "yhteystiedot", en: "contact" },
  faq: { fi: "ukk", en: "faq" },
  blog: { fi: "blogi", en: "blog" },
  "privacy-policy": { fi: "tietosuojaseloste", en: "privacy-policy" },
};

export const PAGE_PATHS: Record<PageKey, Record<Locale, string>> = {
  home: { fi: "/", en: "/en/" },
  "student-union": { fi: "/opiskelijakunta", en: "/en/student-union" },
  membership: { fi: "/jasenyys", en: "/en/membership" },
  news: { fi: "/ajankohtaista", en: "/en/news" },
  advocacy: { fi: "/edunvalvonta", en: "/en/advocacy" },
  services: { fi: "/palvelut", en: "/en/services" },
  contact: { fi: "/yhteystiedot", en: "/en/contact" },
  faq: { fi: "/ukk", en: "/en/faq" },
  blog: { fi: "/blogi", en: "/en/blog" },
  "privacy-policy": { fi: "/tietosuojaseloste", en: "/en/privacy-policy" },
};

export interface AlternateUrls {
  fi: string;
  en: string;
}

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "fi" || value === "en";
}

export function getLocaleFromUrl(url: URL | string): Locale {
  const pathname = typeof url === "string" ? url : url.pathname;
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return "en";
  }
  return "fi";
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

export function getPagePath(locale: Locale, key: PageKey): string {
  return PAGE_PATHS[key][locale];
}

export function getBlogPostPath(locale: Locale, slug: string): string {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, "");
  return locale === "en" ? `/en/blog/${cleanSlug}` : `/blogi/${cleanSlug}`;
}

export function findPageKeyByPath(pathname: string): PageKey | null {
  const normalized = normalizePathname(pathname);
  for (const [key, paths] of Object.entries(PAGE_PATHS) as Array<
    [PageKey, Record<Locale, string>]
  >) {
    if (normalizePathname(paths.fi) === normalized || normalizePathname(paths.en) === normalized) {
      return key;
    }
  }
  return null;
}

export function getAlternatePaths(
  pathname: string,
  overrides?: Partial<AlternateUrls>,
): AlternateUrls {
  const pageKey = findPageKeyByPath(pathname);
  if (pageKey) {
    return {
      fi: overrides?.fi ?? PAGE_PATHS[pageKey].fi,
      en: overrides?.en ?? PAGE_PATHS[pageKey].en,
    };
  }

  const normalized = normalizePathname(pathname);
  if (normalized.startsWith("/blogi/")) {
    const slug = normalized.slice("/blogi/".length);
    return {
      fi: overrides?.fi ?? normalized,
      en: overrides?.en ?? `/en/blog/${slug}`,
    };
  }

  if (normalized.startsWith("/en/blog/")) {
    const slug = normalized.slice("/en/blog/".length);
    return {
      fi: overrides?.fi ?? `/blogi/${slug}`,
      en: overrides?.en ?? normalized,
    };
  }

  return {
    fi: overrides?.fi ?? "/",
    en: overrides?.en ?? "/en/",
  };
}
