import type { ImageValue } from "emdash";

import type { CmsBlock, CmsPageData } from "./types";

interface SlideLike {
  image?: ImageValue | null;
  image_url?: string | null;
  alt?: string | null;
  href?: string | null;
  external?: boolean | null;
}

function hasMedia(img?: ImageValue | null): boolean {
  if (!img || typeof img !== "object") return false;
  const record = img as unknown as Record<string, unknown>;
  if (typeof record.id === "string" && record.id.trim().length > 0) return true;
  if (typeof record.src === "string" && record.src.trim().length > 0) return true;
  if (typeof record.url === "string" && record.url.trim().length > 0) return true;
  const meta = record.meta as Record<string, unknown> | undefined;
  return typeof meta?.storageKey === "string" && meta.storageKey.trim().length > 0;
}

/**
 * Resolve shared media between the Finnish master block and an English translation:
 * - An explicit EmDash Media upload on the English block wins (allows language-specific graphics).
 * - Otherwise, an EmDash Media upload on the Finnish block takes precedence over any fallback URL.
 * - Otherwise, fall back to the Finnish URL (or English URL if Finnish has none).
 */
function pickSharedMedia(
  fiImage?: ImageValue | null,
  fiUrl?: string | null,
  enImage?: ImageValue | null,
  enUrl?: string | null,
): { image: ImageValue | null; image_url: string | null } {
  if (hasMedia(enImage)) {
    return { image: enImage ?? null, image_url: enUrl ?? fiUrl ?? null };
  }
  if (hasMedia(fiImage)) {
    return { image: fiImage ?? null, image_url: fiUrl ?? null };
  }
  return { image: null, image_url: fiUrl || enUrl || null };
}

function isInternalPath(href?: string | null): boolean {
  return typeof href === "string" && href.startsWith("/");
}

function mergeSlides(
  fiSlides?: SlideLike[] | null,
  enSlides?: SlideLike[] | null,
): SlideLike[] | null {
  const fiList = fiSlides ?? [];
  const enList = enSlides ?? [];
  if (fiList.length === 0) return enList.length > 0 ? enList : null;

  return fiList.map((fiSlide, idx) => {
    const enSlide = enList[idx];
    const media = pickSharedMedia(
      fiSlide.image,
      fiSlide.image_url,
      enSlide?.image,
      enSlide?.image_url,
    );
    // Keep English localized internal links (e.g. /en/student-union/#associations),
    // otherwise always sync href from Finnish.
    const href =
      enSlide?.href && isInternalPath(enSlide.href) && isInternalPath(fiSlide.href)
        ? enSlide.href
        : (fiSlide.href ?? enSlide?.href ?? null);

    return {
      image: media.image,
      image_url: media.image_url,
      alt: enSlide?.alt || fiSlide.alt || null,
      href,
      external: fiSlide.external ?? enSlide?.external ?? null,
    };
  });
}

function mergeBlock(fiBlock: CmsBlock, enBlock: CmsBlock): CmsBlock {
  if (fiBlock._type !== enBlock._type) return enBlock;

  switch (fiBlock._type) {
    case "hero": {
      const en = enBlock as typeof fiBlock;
      const media = pickSharedMedia(fiBlock.image, fiBlock.image_url, en.image, en.image_url);
      return {
        ...en,
        variant: fiBlock.variant ?? en.variant ?? null,
        overlay: fiBlock.overlay ?? en.overlay ?? null,
        image: media.image,
        image_url: media.image_url,
      };
    }

    case "page_nav": {
      const en = enBlock as typeof fiBlock;
      return {
        ...en,
        items: en.items && en.items.length > 0 ? en.items : (fiBlock.items ?? null),
      };
    }

    case "feature_cards": {
      const en = enBlock as typeof fiBlock;
      const fiCards = fiBlock.cards ?? [];
      const enCards = en.cards ?? [];
      const cards =
        fiCards.length > 0
          ? fiCards.map((fiCard, idx) => {
              const enCard = enCards[idx];
              if (!enCard) return fiCard;
              return {
                ...enCard,
                icon: fiCard.icon ?? enCard.icon ?? null,
                cta_external: fiCard.cta_external ?? enCard.cta_external ?? null,
                cta_href:
                  enCard.cta_href && isInternalPath(enCard.cta_href)
                    ? enCard.cta_href
                    : (fiCard.cta_href ?? enCard.cta_href ?? null),
              };
            })
          : enCards;
      return {
        ...en,
        overlap: fiBlock.overlap ?? en.overlap ?? null,
        cards,
      };
    }

    case "split_section": {
      const en = enBlock as typeof fiBlock;
      const media = pickSharedMedia(fiBlock.image, fiBlock.image_url, en.image, en.image_url);
      return {
        ...en,
        reverse: fiBlock.reverse ?? en.reverse ?? null,
        align: fiBlock.align ?? en.align ?? null,
        media_width: fiBlock.media_width ?? en.media_width ?? null,
        surface: fiBlock.surface ?? en.surface ?? null,
        media_mode: fiBlock.media_mode ?? en.media_mode ?? null,
        people_group: fiBlock.people_group ?? en.people_group ?? null,
        cta_external: fiBlock.cta_external ?? en.cta_external ?? null,
        image: media.image,
        image_url: media.image_url,
        carousel_slides: mergeSlides(fiBlock.carousel_slides, en.carousel_slides),
      };
    }

    case "stat_panel": {
      const en = enBlock as typeof fiBlock;
      const fiItems = fiBlock.items ?? [];
      const enItems = en.items ?? [];
      const items =
        fiItems.length > 0
          ? fiItems.map((fiItem, idx) => ({
              value: fiItem.value,
              label: enItems[idx]?.label || fiItem.label,
            }))
          : enItems;
      return {
        ...en,
        items,
      };
    }

    case "accordion_section": {
      const en = enBlock as typeof fiBlock;
      return {
        ...en,
        columns: fiBlock.columns ?? en.columns ?? null,
        width: fiBlock.width ?? en.width ?? null,
      };
    }

    case "people_gallery": {
      const en = enBlock as typeof fiBlock;
      return {
        ...en,
        group: fiBlock.group,
        contained: fiBlock.contained ?? en.contained ?? null,
      };
    }

    case "partners_gallery": {
      const en = enBlock as typeof fiBlock;
      return {
        ...en,
        category: fiBlock.category ?? en.category ?? null,
      };
    }

    case "carousel_section": {
      const en = enBlock as typeof fiBlock;
      return {
        ...en,
        variant: fiBlock.variant ?? en.variant ?? null,
        buttons: fiBlock.buttons ?? en.buttons ?? null,
        delay: fiBlock.delay ?? en.delay ?? null,
        surface: fiBlock.surface ?? en.surface ?? null,
        slides: mergeSlides(fiBlock.slides, en.slides),
      };
    }

    case "recent_blogs": {
      const en = enBlock as typeof fiBlock;
      return {
        ...en,
        limit: fiBlock.limit ?? en.limit ?? null,
        show_cta: fiBlock.show_cta ?? en.show_cta ?? null,
      };
    }

    case "instagram_feed": {
      const en = enBlock as typeof fiBlock;
      return {
        ...en,
        limit: fiBlock.limit ?? en.limit ?? null,
        handle: fiBlock.handle ?? en.handle ?? null,
        show_cta: fiBlock.show_cta ?? en.show_cta ?? null,
      };
    }

    case "rich_text_section": {
      const en = enBlock as typeof fiBlock;
      const fiButtons = fiBlock.buttons ?? [];
      const enButtons = en.buttons ?? [];
      const buttons =
        enButtons.length > 0
          ? enButtons.map((btn, idx) => ({
              ...btn,
              external: fiButtons[idx]?.external ?? btn.external ?? null,
            }))
          : fiButtons.length > 0
            ? fiButtons
            : null;
      return {
        ...en,
        width: fiBlock.width ?? en.width ?? null,
        surface: fiBlock.surface ?? en.surface ?? null,
        padding: fiBlock.padding ?? en.padding ?? null,
        centered: fiBlock.centered ?? en.centered ?? null,
        buttons,
      };
    }

    case "contact_embed": {
      const en = enBlock as typeof fiBlock;
      return {
        ...en,
        show_feedback_form: fiBlock.show_feedback_form ?? en.show_feedback_form ?? null,
        feedback_action: fiBlock.feedback_action ?? en.feedback_action ?? null,
        show_map: fiBlock.show_map ?? en.show_map ?? null,
        map_embed_url: fiBlock.map_embed_url ?? en.map_embed_url ?? null,
      };
    }
  }
}

/**
 * Syncs non-text layout, media, and structural settings from the Finnish master
 * page onto its English translation so editors only need to maintain images,
 * carousels, block order, and layout toggles once (on Finnish).
 */
export function mergeLocalizedPage(fiPage: CmsPageData, enPage: CmsPageData): CmsPageData {
  const usedEnIndices = new Set<number>();
  const enBlocks = enPage.layout;

  const mergedLayout: CmsBlock[] = fiPage.layout.map((fiBlock, fiIndex) => {
    // 1. Exact position + same type (fast path when layouts align)
    const direct = enBlocks[fiIndex];
    if (direct && !usedEnIndices.has(fiIndex) && direct._type === fiBlock._type) {
      usedEnIndices.add(fiIndex);
      return mergeBlock(fiBlock, direct);
    }

    // 2. Same type + same section_id (if blocks were reordered on Finnish)
    const fiSectionId = "section_id" in fiBlock ? fiBlock.section_id : undefined;
    if (fiSectionId) {
      const bySectionIdx = enBlocks.findIndex(
        (candidate, idx) =>
          !usedEnIndices.has(idx) &&
          candidate._type === fiBlock._type &&
          "section_id" in candidate &&
          candidate.section_id === fiSectionId,
      );
      if (bySectionIdx >= 0) {
        usedEnIndices.add(bySectionIdx);
        return mergeBlock(fiBlock, enBlocks[bySectionIdx]!);
      }
    }

    // 3. First remaining unmatched English block of the same type
    const byTypeIdx = enBlocks.findIndex(
      (candidate, idx) => !usedEnIndices.has(idx) && candidate._type === fiBlock._type,
    );
    if (byTypeIdx >= 0) {
      usedEnIndices.add(byTypeIdx);
      return mergeBlock(fiBlock, enBlocks[byTypeIdx]!);
    }

    // 4. Newly added Finnish block not yet translated — show it directly
    return fiBlock;
  });

  // Preserve any extra English-only blocks that have no Finnish counterpart
  for (let i = 0; i < enBlocks.length; i++) {
    if (!usedEnIndices.has(i)) {
      mergedLayout.push(enBlocks[i]!);
    }
  }

  return {
    ...enPage,
    navOrder: fiPage.navOrder,
    showInNav: fiPage.showInNav,
    layout: mergedLayout,
  };
}
