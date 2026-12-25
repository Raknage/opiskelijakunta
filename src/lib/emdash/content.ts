import { getCollection } from "astro:content";
import {
  extractPlainText,
  getEmDashCollection,
  getEmDashEntry,
  getTranslations,
  invalidateCollectionCache,
} from "emdash";
import { getDb } from "emdash/runtime";
import type { PortableTextBlock } from "emdash/ui";

import { PAGE_PATHS, PAGE_SLUGS, type Locale, type PageKey } from "@/i18n";
import type { NavPageItem, NavSubmenuItem } from "@/lib/navigation";

import { resolveMediaImageUrl } from "./images";
import { mergeLocalizedPage } from "./locale-sync";
import type {
  BlogPostItem,
  CmsBlock,
  CmsPageData,
  CmsSubmenuItem,
  PartnerItem,
  PeopleGroup,
  PersonItem,
} from "./types";

let autoSeedCompleted = false;
let autoSeedInFlight: Promise<void> | null = null;

/**
 * Ensures initial FI/EN content from `.emdash/seed.json` is populated in a fresh
 * local dev database (e.g. first `pnpm dev` boot on local Cloudflare D1) so all
 * pages, people, partners, and blog posts render immediately without manual steps.
 * Disabled in production builds — seed remote D1 via CLI instead.
 */
export async function ensureEmDashContentSeeded(): Promise<void> {
  if (!import.meta.env.DEV) return;
  if (autoSeedCompleted) return;
  if (autoSeedInFlight) return autoSeedInFlight;

  autoSeedInFlight = (async () => {
    try {
      const existing = await getEmDashCollection("pages", { limit: 1 });
      if (!existing.error && existing.entries.length > 0) {
        autoSeedCompleted = true;
        return;
      }

      const db = await getDb();
      if (!db) return;

      const { applySeed, loadSeed } = await import("emdash/seed");
      const seed = await loadSeed();
      if (!seed) return;

      const result = await applySeed(db, seed, {
        includeContent: true,
        onConflict: "skip",
        skipMediaDownload: true,
      });

      if (result.content.created > 0 || result.content.updated > 0) {
        invalidateCollectionCache("pages");
        invalidateCollectionCache("people");
        invalidateCollectionCache("partners");
        invalidateCollectionCache("posts");
        console.log(
          `[TUO EmDash] Auto-seeded ${result.content.created} content entries (${result.collections.created} collections, ${result.blockTypes.created} block types).`,
        );
      }
      autoSeedCompleted = true;
    } catch (error) {
      console.warn("[TUO EmDash] Auto-seed skipped:", error);
    } finally {
      autoSeedInFlight = null;
    }
  })();

  return autoSeedInFlight;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function asOptionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
}

function asNumber(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function asSubmenu(value: unknown): CmsSubmenuItem[] {
  if (!Array.isArray(value)) return [];
  const items: CmsSubmenuItem[] = [];
  for (const item of value) {
    if (item && typeof item === "object") {
      const record = item as Record<string, unknown>;
      const label = asString(record.label).trim();
      const href = asString(record.href).trim();
      if (label && href) {
        items.push({
          label,
          href,
          external: Boolean(record.external),
        });
      }
    }
  }
  return items;
}

function toPageUrl(locale: Locale, slug: string, pageKey?: string): string {
  if (pageKey && pageKey in PAGE_PATHS) {
    return PAGE_PATHS[pageKey as PageKey][locale];
  }
  if (slug === "etusivu" || slug === "home") {
    return locale === "en" ? "/en/" : "/";
  }
  return locale === "en" ? `/en/${slug}` : `/${slug}`;
}

function mapRawPage(entry: { id: string; data: object }, locale: Locale): CmsPageData {
  const data = entry.data as Record<string, unknown>;
  const slug = asString(data.slug) || entry.id;
  const pageKey = asString(data.page_key) || slug;
  const layout = Array.isArray(data.layout) ? (data.layout as CmsBlock[]) : [];

  return {
    id: entry.id,
    slug,
    locale,
    pageKey,
    title: asString(data.title) || slug,
    description: asOptionalString(data.description),
    navOrder: asNumber(data.nav_order, 99),
    showInNav: asBoolean(data.show_in_nav, true),
    submenu: asSubmenu(data.submenu),
    layout,
  };
}

async function fetchRawCmsPage(pageKey: PageKey, locale: Locale): Promise<CmsPageData | null> {
  const expectedSlug = PAGE_SLUGS[pageKey][locale];
  const { entry } = await getEmDashEntry("pages", expectedSlug, { locale });
  if (entry) {
    return mapRawPage(entry, locale);
  }

  const { entries } = await getEmDashCollection("pages", {
    locale,
    status: "published",
    where: { page_key: pageKey },
    limit: 1,
  });
  if (entries[0]) {
    return mapRawPage(entries[0], locale);
  }
  return null;
}

export async function getCmsPage(pageKey: PageKey, locale: Locale): Promise<CmsPageData | null> {
  await ensureEmDashContentSeeded();

  try {
    if (locale === "fi") {
      return await fetchRawCmsPage(pageKey, "fi");
    }

    const [fiPage, enPage] = await Promise.all([
      fetchRawCmsPage(pageKey, "fi"),
      fetchRawCmsPage(pageKey, "en"),
    ]);

    if (fiPage && enPage) {
      return mergeLocalizedPage(fiPage, enPage);
    }
    return enPage ?? fiPage;
  } catch (error) {
    console.warn(`[TUO EmDash] Failed to load page "${pageKey}" (${locale}):`, error);
  }
  return null;
}

export async function getCmsPageBySlug(slug: string, locale: Locale): Promise<CmsPageData | null> {
  await ensureEmDashContentSeeded();
  try {
    const { entry } = await getEmDashEntry("pages", slug, { locale });
    if (entry) {
      return mapRawPage(entry, locale);
    }
  } catch (error) {
    console.warn(`[TUO EmDash] Failed to load page slug "${slug}" (${locale}):`, error);
  }
  return null;
}

const FALLBACK_NAV: Record<Locale, NavPageItem[]> = {
  fi: [
    { title: "Opiskelijakunta", url: "/opiskelijakunta", navOrder: 1, submenu: [] },
    { title: "Jäsenyys", url: "/jasenyys", navOrder: 2, submenu: [] },
    { title: "Ajankohtaista", url: "/ajankohtaista", navOrder: 3, submenu: [] },
    { title: "Edunvalvonta", url: "/edunvalvonta", navOrder: 4, submenu: [] },
    { title: "Palvelut", url: "/palvelut", navOrder: 5, submenu: [] },
    { title: "Yhteystiedot", url: "/yhteystiedot", navOrder: 6, submenu: [] },
    { title: "UKK", url: "/ukk", navOrder: 7, submenu: [] },
  ],
  en: [
    { title: "Student Union", url: "/en/student-union", navOrder: 1, submenu: [] },
    { title: "Membership", url: "/en/membership", navOrder: 2, submenu: [] },
    { title: "News", url: "/en/news", navOrder: 3, submenu: [] },
    { title: "Advocacy", url: "/en/advocacy", navOrder: 4, submenu: [] },
    { title: "Services", url: "/en/services", navOrder: 5, submenu: [] },
    { title: "Contact", url: "/en/contact", navOrder: 6, submenu: [] },
    { title: "FAQ", url: "/en/faq", navOrder: 7, submenu: [] },
  ],
};

export async function getNavPages(locale: Locale): Promise<NavPageItem[]> {
  await ensureEmDashContentSeeded();

  try {
    const [localizedRes, fiRes] = await Promise.all([
      getEmDashCollection("pages", {
        locale,
        status: "published",
        limit: 50,
      }),
      locale === "fi"
        ? Promise.resolve(null)
        : getEmDashCollection("pages", {
            locale: "fi",
            status: "published",
            limit: 50,
          }),
    ]);

    const fiByKey = new Map<string, CmsPageData>();
    if (fiRes && !fiRes.error) {
      for (const entry of fiRes.entries) {
        const mapped = mapRawPage(entry, "fi");
        fiByKey.set(mapped.pageKey, mapped);
      }
    }

    if (!localizedRes.error && localizedRes.entries.length > 0) {
      const items = localizedRes.entries
        .map((entry) => {
          const page = mapRawPage(entry, locale);
          const fiPage = fiByKey.get(page.pageKey);
          return fiPage
            ? { ...page, navOrder: fiPage.navOrder, showInNav: fiPage.showInNav }
            : page;
        })
        .filter((page) => page.showInNav && page.pageKey !== "home")
        .sort((a, b) => a.navOrder - b.navOrder)
        .map<NavPageItem>((page) => ({
          title: page.title,
          url: toPageUrl(locale, page.slug, page.pageKey),
          navOrder: page.navOrder,
          submenu: page.submenu.map<NavSubmenuItem>((sub) => ({
            label: sub.label,
            href: sub.href,
            external: Boolean(sub.external),
          })),
        }));

      if (items.length > 0) return items;
    }
  } catch (error) {
    console.warn(`[TUO EmDash] Failed to load navigation (${locale}):`, error);
  }

  return FALLBACK_NAV[locale];
}

function mapRawPerson(entry: { id: string; data: object }): PersonItem | null {
  const data = entry.data as Record<string, unknown>;
  const rawGroups = Array.isArray(data.groups) ? data.groups : [];
  const groups = rawGroups.filter(
    (g): g is PeopleGroup =>
      g === "hallitus" ||
      g === "henkilokunta" ||
      g === "edustajisto" ||
      g === "hairintayhdyshenkilo",
  );

  const image = resolveMediaImageUrl(
    data.image as { src?: string } | null | undefined,
    asOptionalString(data.image_url),
  );
  if (!image) return null;

  return {
    id: entry.id,
    slug: asString(data.slug) || entry.id,
    name: asString(data.name),
    title: asString(data.title),
    role: asOptionalString(data.role),
    email: asOptionalString(data.email),
    phone: asOptionalString(data.phone),
    image,
    groups,
    sortOrder: asNumber(data.sort_order, 100),
  };
}

export async function getPeopleByGroup(group: PeopleGroup, locale: Locale): Promise<PersonItem[]> {
  await ensureEmDashContentSeeded();

  try {
    const [fiRes, enRes] = await Promise.all([
      getEmDashCollection("people", {
        locale: "fi",
        status: "published",
        limit: 100,
      }),
      locale === "en"
        ? getEmDashCollection("people", {
            locale: "en",
            status: "published",
            limit: 100,
          })
        : Promise.resolve(null),
    ]);

    const enBySlug = new Map<string, PersonItem>();
    const enByName = new Map<string, PersonItem>();
    if (enRes && !enRes.error) {
      for (const entry of enRes.entries) {
        const mapped = mapRawPerson(entry);
        if (!mapped) continue;
        enBySlug.set(mapped.slug, mapped);
        if (mapped.name) enByName.set(mapped.name.toLowerCase(), mapped);
      }
    }

    if (!fiRes.error && fiRes.entries.length > 0) {
      return fiRes.entries
        .map((entry): PersonItem | null => {
          const fiPerson = mapRawPerson(entry);
          if (!fiPerson || !fiPerson.groups.includes(group)) return null;
          if (locale === "fi") return fiPerson;

          const enPerson = enBySlug.get(fiPerson.slug) ?? enByName.get(fiPerson.name.toLowerCase());
          if (!enPerson) return fiPerson;

          return {
            ...fiPerson,
            id: enPerson.id,
            title: enPerson.title || fiPerson.title,
            role: enPerson.role ?? fiPerson.role,
          };
        })
        .filter((item): item is PersonItem => item !== null)
        .sort((a, b) => a.sortOrder - b.sortOrder);
    }

    if (locale === "en" && enRes && !enRes.error && enRes.entries.length > 0) {
      return enRes.entries
        .map((entry) => mapRawPerson(entry))
        .filter((item): item is PersonItem => item !== null && item.groups.includes(group))
        .sort((a, b) => a.sortOrder - b.sortOrder);
    }
  } catch (error) {
    console.warn(`[TUO EmDash] Failed to load people group "${group}" (${locale}):`, error);
  }

  return [];
}

export async function getPartners(category = "kumppaniyhdistykset"): Promise<PartnerItem[]> {
  await ensureEmDashContentSeeded();

  try {
    const { entries, error } = await getEmDashCollection("partners", {
      locale: "fi",
      status: "published",
      limit: 100,
    });

    if (!error && entries.length > 0) {
      return entries
        .map((entry): PartnerItem | null => {
          const data = entry.data;
          const entryCategory = asString(data.category) || "kumppaniyhdistykset";
          if (category && entryCategory !== category) return null;

          const image = resolveMediaImageUrl(
            data.image as { src?: string } | null | undefined,
            asOptionalString(data.image_url),
          );
          if (!image) return null;

          return {
            id: entry.id,
            slug: asString(data.slug) || entry.id,
            name: asString(data.name),
            category: entryCategory,
            image,
            link: asOptionalString(data.link),
            sortOrder: asNumber(data.sort_order, 100),
          };
        })
        .filter((item): item is PartnerItem => item !== null)
        .sort((a, b) => a.sortOrder - b.sortOrder);
    }
  } catch (error) {
    console.warn(`[TUO EmDash] Failed to load partners (${category}):`, error);
  }

  return [];
}

function parseDateValue(value: unknown): Date {
  if (value instanceof Date && !Number.isNaN(value.valueOf())) return value;
  if (typeof value === "string" && value.length > 0) {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.valueOf())) return parsed;
  }
  return new Date();
}

function mapEmDashPost(
  entry: { id: string; data: object },
  locale: Locale,
  alternateSlugs?: Partial<Record<Locale, string>>,
): BlogPostItem {
  const data = entry.data as Record<string, unknown>;
  const portableText = Array.isArray(data.content)
    ? (data.content as PortableTextBlock[])
    : undefined;
  const excerpt =
    asOptionalString(data.excerpt) ||
    (portableText ? extractPlainText(portableText as never).slice(0, 320) : undefined);

  return {
    id: entry.id,
    slug: asString(data.slug) || entry.id,
    locale,
    title: asString(data.title),
    date: parseDateValue(data.published_date ?? data.publishedAt ?? data.createdAt),
    excerpt,
    featuredImageUrl: resolveMediaImageUrl(
      data.featured_image as { src?: string } | null | undefined,
      asOptionalString(data.featured_image_url),
    ),
    featuredImageAlt: asOptionalString(data.featured_image_alt) || asString(data.title),
    portableText,
    alternateSlugs,
  };
}

function hasUploadedFeaturedImage(entry: { data: object }): boolean {
  const data = entry.data as Record<string, unknown>;
  const media = data.featured_image as Record<string, unknown> | null | undefined;
  if (!media || typeof media !== "object") return false;
  if (typeof media.id === "string" && media.id.trim().length > 0) return true;
  if (typeof media.src === "string" && media.src.trim().length > 0) return true;
  const meta = media.meta as Record<string, unknown> | undefined;
  return typeof meta?.storageKey === "string" && meta.storageKey.trim().length > 0;
}

export async function getBlogPosts(locale: Locale, limit?: number): Promise<BlogPostItem[]> {
  await ensureEmDashContentSeeded();

  const items: BlogPostItem[] = [];

  try {
    const { entries, error } = await getEmDashCollection("posts", {
      locale,
      status: "published",
      limit: limit ?? 500,
    });

    if (!error && entries.length > 0) {
      let fiPostsBySlug: Map<string, BlogPostItem> | null = null;
      if (locale === "en" && entries.some((entry) => !hasUploadedFeaturedImage(entry))) {
        const fiRes = await getEmDashCollection("posts", {
          locale: "fi",
          status: "published",
          limit: 500,
        });
        if (!fiRes.error && fiRes.entries.length > 0) {
          fiPostsBySlug = new Map(
            fiRes.entries.map((fiEntry) => {
              const mapped = mapEmDashPost(fiEntry, "fi");
              return [mapped.slug, mapped];
            }),
          );
        }
      }

      for (const entry of entries) {
        const mapped = mapEmDashPost(entry, locale);
        if (locale === "en" && fiPostsBySlug && !hasUploadedFeaturedImage(entry)) {
          try {
            const { translations } = await getTranslations("posts", entry.id);
            const fiSibling = translations.find((t) => t.locale === "fi" && t.slug);
            const fiPost = fiSibling?.slug ? fiPostsBySlug.get(fiSibling.slug) : undefined;
            if (fiPost) {
              mapped.featuredImageUrl = fiPost.featuredImageUrl ?? mapped.featuredImageUrl;
              mapped.date = fiPost.date;
            }
          } catch {
            // Ignore translation lookup errors
          }
        }
        items.push(mapped);
      }
    }
  } catch (error) {
    console.warn(`[TUO EmDash] Failed to load blog posts (${locale}):`, error);
  }

  // Optional fallback/supplement from WordPress collection when configured on Finnish locale
  if (locale === "fi" && items.length === 0) {
    try {
      const wpPosts = await getCollection("posts");
      for (const wp of wpPosts) {
        items.push({
          id: wp.id,
          slug: wp.data.slug,
          locale: "fi",
          title: wp.data.title,
          date: wp.data.date,
          featuredImageUrl: wp.data.featuredImage?.node.guid,
          featuredImageAlt: wp.data.featuredImage?.node.title || wp.data.title,
          htmlContent: wp.data.content,
        });
      }
    } catch {
      // WordPress collection unavailable — ignore
    }
  }

  items.sort((a, b) => b.date.valueOf() - a.date.valueOf());
  return typeof limit === "number" ? items.slice(0, limit) : items;
}

export async function getBlogPostBySlug(
  slug: string,
  locale: Locale,
): Promise<BlogPostItem | null> {
  await ensureEmDashContentSeeded();

  try {
    const { entry } = await getEmDashEntry("posts", slug, { locale });
    if (entry) {
      const alternateSlugs: Partial<Record<Locale, string>> = { [locale]: slug };
      try {
        const { translations } = await getTranslations("posts", entry.id);
        for (const t of translations) {
          if ((t.locale === "fi" || t.locale === "en") && t.slug) {
            alternateSlugs[t.locale] = t.slug;
          }
        }
      } catch {
        // Ignore translation lookup errors
      }
      const mapped = mapEmDashPost(entry, locale, alternateSlugs);
      if (locale === "en" && alternateSlugs.fi && !hasUploadedFeaturedImage(entry)) {
        try {
          const { entry: fiEntry } = await getEmDashEntry("posts", alternateSlugs.fi, {
            locale: "fi",
          });
          if (fiEntry) {
            const fiPost = mapEmDashPost(fiEntry, "fi");
            mapped.featuredImageUrl = fiPost.featuredImageUrl ?? mapped.featuredImageUrl;
            mapped.date = fiPost.date;
          }
        } catch {
          // Ignore FI sibling lookup errors
        }
      }
      return mapped;
    }
  } catch (error) {
    console.warn(`[TUO EmDash] Failed to load blog post "${slug}" (${locale}):`, error);
  }

  if (locale === "fi") {
    try {
      const wpPosts = await getCollection("posts");
      const found = wpPosts.find((p) => p.data.slug === slug);
      if (found) {
        return {
          id: found.id,
          slug: found.data.slug,
          locale: "fi",
          title: found.data.title,
          date: found.data.date,
          featuredImageUrl: found.data.featuredImage?.node.guid,
          featuredImageAlt: found.data.featuredImage?.node.title || found.data.title,
          htmlContent: found.data.content,
        };
      }
    } catch {
      // Ignore
    }
  }

  return null;
}

export function blogPostToPlainDescription(post: BlogPostItem): string {
  if (post.excerpt) return post.excerpt;
  if (post.portableText) {
    return extractPlainText(post.portableText as never).slice(0, 320);
  }
  return "";
}
