import type { ImageMetadata } from "astro";
import type { ImageValue } from "emdash";
import type { PortableTextBlock } from "emdash/ui";

import type { Locale } from "@/i18n";

export type PeopleGroup = "hallitus" | "henkilokunta" | "edustajisto" | "hairintayhdyshenkilo";

export interface PersonItem {
  id: string;
  slug: string;
  name: string;
  title: string;
  role?: string | undefined;
  email?: string | undefined;
  phone?: string | undefined;
  image: string;
  groups: PeopleGroup[];
  sortOrder: number;
}

export interface PartnerItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  image: string | ImageMetadata;
  link?: string | undefined;
  sortOrder: number;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  locale: Locale;
  title: string;
  date: Date;
  excerpt?: string | undefined;
  featuredImageUrl?: string | undefined;
  featuredImageAlt?: string | undefined;
  portableText?: PortableTextBlock[] | undefined;
  htmlContent?: string | undefined;
  alternateSlugs?: Partial<Record<Locale, string>> | undefined;
}

export interface CmsSubmenuItem {
  label: string;
  href: string;
  external?: boolean | null | undefined;
}

export interface CmsPageData {
  id: string;
  slug: string;
  locale: Locale;
  pageKey: string;
  title: string;
  description?: string | undefined;
  navOrder: number;
  showInNav: boolean;
  submenu: CmsSubmenuItem[];
  layout: CmsBlock[];
}

export interface HeroBlock {
  _type: "hero";
  _version: number;
  _key: string;
  title: string;
  variant?: "home" | "page" | null;
  image?: ImageValue | null;
  image_url?: string | null;
  overlay?: boolean | null;
}

export interface PageNavBlock {
  _type: "page_nav";
  _version: number;
  _key: string;
  items?: Array<{
    label: string;
    href: string;
    external?: boolean | null;
  }> | null;
}

export interface FeatureCardsBlock {
  _type: "feature_cards";
  _version: number;
  _key: string;
  overlap?: boolean | null;
  cards?: Array<{
    icon?: string | null;
    title: string;
    description?: string | null;
    cta_label?: string | null;
    cta_href?: string | null;
    cta_external?: boolean | null;
  }> | null;
}

export interface SplitSectionBlock {
  _type: "split_section";
  _version: number;
  _key: string;
  section_id?: string | null;
  title?: string | null;
  body?: PortableTextBlock[] | null;
  image?: ImageValue | null;
  image_url?: string | null;
  image_alt?: string | null;
  reverse?: boolean | null;
  align?: "center" | "start" | null;
  media_width?: "half" | "third" | "two-thirds" | null;
  surface?: "none" | "default" | "elevated" | "brand" | null;
  cta_label?: string | null;
  cta_href?: string | null;
  cta_external?: boolean | null;
  checklist_items?: Array<{ text: string }> | null;
  media_mode?: "image" | "people" | "accordion" | "carousel" | "none" | null;
  people_group?: PeopleGroup | null;
  media_heading?: string | null;
  accordion_group?: string | null;
  accordion_items?: Array<{ title: string; content: string }> | null;
  carousel_slides?: Array<{
    image?: ImageValue | null;
    image_url?: string | null;
    alt?: string | null;
    href?: string | null;
    external?: boolean | null;
  }> | null;
}

export interface StatPanelBlock {
  _type: "stat_panel";
  _version: number;
  _key: string;
  items?: Array<{ value: string; label: string }> | null;
}

export interface AccordionSectionBlock {
  _type: "accordion_section";
  _version: number;
  _key: string;
  section_id?: string | null;
  title?: string | null;
  columns?: "1" | "2" | "3" | null;
  width?: "default" | "narrow" | null;
  group_name?: string | null;
  items?: Array<{ title: string; content: string }> | null;
}

export interface PeopleGalleryBlock {
  _type: "people_gallery";
  _version: number;
  _key: string;
  section_id?: string | null;
  group: PeopleGroup;
  contained?: boolean | null;
}

export interface PartnersGalleryBlock {
  _type: "partners_gallery";
  _version: number;
  _key: string;
  section_id?: string | null;
  category?: string | null;
}

export interface CarouselSectionBlock {
  _type: "carousel_section";
  _version: number;
  _key: string;
  section_id?: string | null;
  variant?: "strip" | "single" | null;
  buttons?: boolean | null;
  delay?: number | null;
  surface?: "default" | "elevated" | "none" | null;
  slides?: Array<{
    image?: ImageValue | null;
    image_url?: string | null;
    alt?: string | null;
    href?: string | null;
    external?: boolean | null;
  }> | null;
}

export interface RecentBlogsBlock {
  _type: "recent_blogs";
  _version: number;
  _key: string;
  section_id?: string | null;
  heading?: string | null;
  intro?: string | null;
  limit?: number | null;
  show_cta?: boolean | null;
  cta_label?: string | null;
  cta_href?: string | null;
}

export interface InstagramFeedBlock {
  _type: "instagram_feed";
  _version: number;
  _key: string;
  section_id?: string | null;
  limit?: number | null;
  title?: string | null;
  handle?: string | null;
  show_cta?: boolean | null;
}

export interface RichTextSectionBlock {
  _type: "rich_text_section";
  _version: number;
  _key: string;
  section_id?: string | null;
  title?: string | null;
  body?: PortableTextBlock[] | null;
  width?: "default" | "narrow" | "wide" | null;
  surface?: "none" | "default" | "elevated" | "brand" | null;
  padding?: "sm" | "md" | "lg" | null;
  centered?: boolean | null;
  buttons?: Array<{
    label: string;
    href: string;
    external?: boolean | null;
  }> | null;
}

export interface ContactEmbedBlock {
  _type: "contact_embed";
  _version: number;
  _key: string;
  section_id?: string | null;
  left_id?: string | null;
  left_title?: string | null;
  left_body?: PortableTextBlock[] | null;
  right_id?: string | null;
  right_title?: string | null;
  right_body?: PortableTextBlock[] | null;
  show_feedback_form?: boolean | null;
  feedback_id?: string | null;
  feedback_title?: string | null;
  feedback_action?: string | null;
  show_map?: boolean | null;
  map_embed_url?: string | null;
  map_title?: string | null;
}

export type CmsBlock =
  | HeroBlock
  | PageNavBlock
  | FeatureCardsBlock
  | SplitSectionBlock
  | StatPanelBlock
  | AccordionSectionBlock
  | PeopleGalleryBlock
  | PartnersGalleryBlock
  | CarouselSectionBlock
  | RecentBlogsBlock
  | InstagramFeedBlock
  | RichTextSectionBlock
  | ContactEmbedBlock;
