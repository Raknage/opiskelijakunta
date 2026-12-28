export interface BlockSubFieldDefinition {
  slug: string;
  label: string;
  type: "string" | "text" | "boolean" | "integer" | "number" | "url" | "select" | "image";
  required?: boolean;
  defaultValue?: unknown;
  options?: string[];
  validation?: Record<string, unknown>;
}

export interface BlockFieldDefinition {
  slug: string;
  label: string;
  type:
    | "string"
    | "text"
    | "boolean"
    | "integer"
    | "number"
    | "url"
    | "select"
    | "image"
    | "portableText"
    | "repeater";
  required?: boolean;
  defaultValue?: unknown;
  validation?: {
    min?: number;
    max?: number;
    minLength?: number;
    maxLength?: number;
    minItems?: number;
    maxItems?: number;
    options?: string[];
    subFields?: BlockSubFieldDefinition[];
  };
  options?: Record<string, unknown>;
}

export interface BlockTypeDefinition {
  slug: string;
  label: string;
  description: string;
  icon: string;
  category: string;
  fields: BlockFieldDefinition[];
}

export const PEOPLE_GROUP_OPTIONS = [
  "hallitus",
  "henkilokunta",
  "edustajisto",
  "hairintayhdyshenkilo",
];

/**
 * Declarative source of truth for all TUO EmDash block types.
 * Changes made here are automatically synced to D1 (local, preview, and production)
 * on Worker startup via `src/middleware.ts` -> `ensureBlockTypesSynced()`.
 */
export const BLOCK_TYPES: BlockTypeDefinition[] = [
  {
    slug: "hero",
    label: "Hero",
    description: "Page or homepage hero banner with background image and heading.",
    icon: "image",
    category: "Layout",
    fields: [
      { label: "Title", required: true, slug: "title", type: "string" },
      {
        defaultValue: "page",
        label: "Variant",
        slug: "variant",
        type: "select",
        validation: { options: ["page", "home"] },
      },
      { label: "Background image (Media)", slug: "image", type: "image" },
      { label: "Gradient overlay", slug: "overlay", type: "boolean" },
    ],
  },
  {
    slug: "page_nav",
    label: "Page Navigation",
    description: "In-page section anchor navigation bar.",
    icon: "list",
    category: "Navigation",
    fields: [
      {
        label: "Anchor links (leave empty to use page submenu)",
        slug: "items",
        type: "repeater",
        validation: {
          subFields: [
            { label: "Label", required: true, slug: "label", type: "string" },
            { label: "Anchor or URL", required: true, slug: "href", type: "string" },
            { label: "Open in new tab", slug: "external", type: "boolean" },
          ],
        },
      },
    ],
  },
  {
    slug: "feature_cards",
    label: "Feature Cards Panel",
    description: "Elevated panel with icon highlight cards and CTA buttons.",
    icon: "layout-grid",
    category: "Layout",
    fields: [
      { defaultValue: true, label: "Overlap hero banner", slug: "overlap", type: "boolean" },
      {
        label: "Cards",
        slug: "cards",
        type: "repeater",
        validation: {
          subFields: [
            {
              label: "Icon",
              options: [
                "heart",
                "star",
                "coffee",
                "shopping-cart",
                "users",
                "shield",
                "calendar",
                "book-open",
              ],
              slug: "icon",
              type: "select",
            },
            { label: "Title", required: true, slug: "title", type: "string" },
            { label: "Description", slug: "description", type: "text" },
            { label: "Button label", slug: "cta_label", type: "string" },
            { label: "Button link", slug: "cta_href", type: "string" },
            { label: "Open in new tab", slug: "cta_external", type: "boolean" },
          ],
        },
      },
    ],
  },
  {
    slug: "split_section",
    label: "Split Section",
    description: "Two-column content section with image, people gallery, accordion, or carousel.",
    icon: "columns",
    category: "Layout",
    fields: [
      { label: "Anchor ID", slug: "section_id", type: "string" },
      { label: "Heading", slug: "title", type: "string" },
      { label: "Content", slug: "body", type: "portableText" },
      {
        label: "Checklist items (optional)",
        slug: "checklist_items",
        type: "repeater",
        validation: {
          subFields: [{ label: "Item text", required: true, slug: "text", type: "text" }],
        },
      },
      { label: "CTA button label", slug: "cta_label", type: "string" },
      { label: "CTA button link", slug: "cta_href", type: "string" },
      { label: "Open CTA in new tab", slug: "cta_external", type: "boolean" },
      {
        defaultValue: "image",
        label: "Media column type",
        slug: "media_mode",
        type: "select",
        validation: { options: ["image", "people", "accordion", "carousel", "none"] },
      },
      { label: "Image (Media)", slug: "image", type: "image" },
      { label: "Image alt text", slug: "image_alt", type: "string" },
      {
        label: "People group (when Media type = people)",
        slug: "people_group",
        type: "select",
        validation: { options: PEOPLE_GROUP_OPTIONS },
      },
      { label: "Media column heading", slug: "media_heading", type: "string" },
      { label: "Accordion group name", slug: "accordion_group", type: "string" },
      {
        label: "Accordion items (when Media type = accordion)",
        slug: "accordion_items",
        type: "repeater",
        validation: {
          subFields: [
            { label: "Title", required: true, slug: "title", type: "string" },
            {
              label: "Content (Markdown supported)",
              required: true,
              slug: "content",
              type: "text",
            },
          ],
        },
      },
      {
        label: "Carousel slides (when Media type = carousel)",
        slug: "carousel_slides",
        type: "repeater",
        validation: {
          subFields: [
            { label: "Image (Media)", slug: "image", type: "image" },
            { label: "Alt text", slug: "alt", type: "string" },
            { label: "Link URL", slug: "href", type: "string" },
            { label: "Open in new tab", slug: "external", type: "boolean" },
          ],
        },
      },
      { label: "Media on right (desktop)", slug: "reverse", type: "boolean" },
      {
        defaultValue: "center",
        label: "Vertical alignment",
        slug: "align",
        type: "select",
        validation: { options: ["center", "start"] },
      },
      {
        defaultValue: "half",
        label: "Media column width",
        slug: "media_width",
        type: "select",
        validation: { options: ["half", "third", "two-thirds"] },
      },
      {
        defaultValue: "elevated",
        label: "Surface style",
        slug: "surface",
        type: "select",
        validation: { options: ["elevated", "default", "brand", "none"] },
      },
    ],
  },
  {
    slug: "stat_panel",
    label: "Statistics Panel",
    description: "Key metrics highlight panel.",
    icon: "bar-chart",
    category: "Content",
    fields: [
      {
        label: "Statistics",
        slug: "items",
        type: "repeater",
        validation: {
          subFields: [
            { label: "Value (e.g. 1600+)", required: true, slug: "value", type: "string" },
            { label: "Label", required: true, slug: "label", type: "string" },
          ],
        },
      },
    ],
  },
  {
    slug: "accordion_section",
    label: "Accordion / Collapsible Grid",
    description: "Expandable collapsible items in 1, 2, or 3 columns.",
    icon: "chevrons-down",
    category: "Content",
    fields: [
      { label: "Anchor ID", slug: "section_id", type: "string" },
      { label: "Optional section heading", slug: "title", type: "string" },
      {
        defaultValue: "3",
        label: "Columns",
        slug: "columns",
        type: "select",
        validation: { options: ["1", "2", "3"] },
      },
      {
        defaultValue: "default",
        label: "Container width",
        slug: "width",
        type: "select",
        validation: { options: ["default", "narrow"] },
      },
      { label: "Exclusive accordion group name", slug: "group_name", type: "string" },
      {
        label: "Collapsible items",
        slug: "items",
        type: "repeater",
        validation: {
          subFields: [
            { label: "Title", required: true, slug: "title", type: "string" },
            {
              label: "Content (Markdown supported)",
              required: true,
              slug: "content",
              type: "text",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "people_gallery",
    label: "People Gallery",
    description:
      "Displays members from a TUO people group (Board, Staff, Council, Harassment Contacts).",
    icon: "users",
    category: "Collections",
    fields: [
      { label: "Anchor ID", slug: "section_id", type: "string" },
      {
        label: "People group",
        required: true,
        slug: "group",
        type: "select",
        validation: { options: PEOPLE_GROUP_OPTIONS },
      },
      { defaultValue: true, label: "Contained width", slug: "contained", type: "boolean" },
    ],
  },
  {
    slug: "partners_gallery",
    label: "Partners Gallery",
    description: "Displays partner associations from the Partners collection.",
    icon: "handshake",
    category: "Collections",
    fields: [
      { label: "Anchor ID", slug: "section_id", type: "string" },
      {
        defaultValue: "kumppaniyhdistykset",
        label: "Partner category",
        slug: "category",
        type: "string",
      },
    ],
  },
  {
    slug: "carousel_section",
    label: "Carousel Strip",
    description: "Image carousel strip (e.g. partner logos).",
    icon: "gallery-horizontal",
    category: "Media",
    fields: [
      { label: "Anchor ID", slug: "section_id", type: "string" },
      {
        defaultValue: "strip",
        label: "Variant",
        slug: "variant",
        type: "select",
        validation: { options: ["strip", "single"] },
      },
      { defaultValue: true, label: "Show navigation arrows", slug: "buttons", type: "boolean" },
      { defaultValue: 3000, label: "Autoplay delay (ms)", slug: "delay", type: "integer" },
      {
        defaultValue: "default",
        label: "Surface style",
        slug: "surface",
        type: "select",
        validation: { options: ["default", "elevated", "none"] },
      },
      {
        label: "Slides",
        slug: "slides",
        type: "repeater",
        validation: {
          subFields: [
            { label: "Image (Media)", slug: "image", type: "image" },
            { label: "Alt text", slug: "alt", type: "string" },
            { label: "Link URL", slug: "href", type: "string" },
            { label: "Open in new tab", slug: "external", type: "boolean" },
          ],
        },
      },
    ],
  },
  {
    slug: "recent_blogs",
    label: "Recent News & Blog Posts",
    description: "Shows the latest localized blog posts with an optional intro heading.",
    icon: "newspaper",
    category: "Collections",
    fields: [
      { label: "Anchor ID", slug: "section_id", type: "string" },
      { label: "Optional section heading", slug: "heading", type: "string" },
      { label: "Optional intro text", slug: "intro", type: "text" },
      { defaultValue: 3, label: "Number of posts", slug: "limit", type: "integer" },
      { defaultValue: true, label: "Show View All button", slug: "show_cta", type: "boolean" },
      { label: "Custom CTA label", slug: "cta_label", type: "string" },
      { label: "Custom CTA link", slug: "cta_href", type: "string" },
    ],
  },
  {
    slug: "instagram_feed",
    label: "Instagram Feed",
    description: "Server Island Instagram feed with graceful fallback.",
    icon: "instagram",
    category: "Social",
    fields: [
      { label: "Anchor ID", slug: "section_id", type: "string" },
      { label: "Behold feed URL", slug: "feed_url", type: "url" },
      {
        defaultValue: 21600,
        label: "Cache TTL (seconds)",
        slug: "cache_ttl",
        type: "integer",
        validation: { min: 60 },
      },
      { defaultValue: 6, label: "Number of posts", slug: "limit", type: "integer" },
      { label: "Custom heading", slug: "title", type: "string" },
      {
        defaultValue: "opiskelijakunta_tuo",
        label: "Instagram handle",
        slug: "handle",
        type: "string",
      },
      { defaultValue: true, label: "Show Follow button", slug: "show_cta", type: "boolean" },
    ],
  },
  {
    slug: "rich_text_section",
    label: "Rich Text Section",
    description: "Full-width or narrow prose section with optional CTA buttons.",
    icon: "file-text",
    category: "Content",
    fields: [
      { label: "Anchor ID", slug: "section_id", type: "string" },
      { label: "Heading", slug: "title", type: "string" },
      { label: "Body", required: true, slug: "body", type: "portableText" },
      {
        defaultValue: "default",
        label: "Width",
        slug: "width",
        type: "select",
        validation: { options: ["default", "narrow", "wide"] },
      },
      {
        defaultValue: "none",
        label: "Surface",
        slug: "surface",
        type: "select",
        validation: { options: ["none", "default", "elevated", "brand"] },
      },
      {
        defaultValue: "md",
        label: "Padding",
        slug: "padding",
        type: "select",
        validation: { options: ["sm", "md", "lg"] },
      },
      { label: "Center align text", slug: "centered", type: "boolean" },
      {
        label: "Action buttons",
        slug: "buttons",
        type: "repeater",
        validation: {
          subFields: [
            { label: "Label", required: true, slug: "label", type: "string" },
            { label: "Link", required: true, slug: "href", type: "string" },
            { label: "Open in new tab", slug: "external", type: "boolean" },
          ],
        },
      },
    ],
  },
  {
    slug: "contact_embed",
    label: "Contact Panels, Map & Feedback Form",
    description:
      "Two-column office/invoicing info panels with optional feedback form or map embed.",
    icon: "map-pin",
    category: "Contact",
    fields: [
      { label: "Anchor ID", slug: "section_id", type: "string" },
      { label: "Left panel ID", slug: "left_id", type: "string" },
      { label: "Left panel title", slug: "left_title", type: "string" },
      { label: "Left panel content", slug: "left_body", type: "portableText" },
      { label: "Right panel ID", slug: "right_id", type: "string" },
      { label: "Right panel title", slug: "right_title", type: "string" },
      { label: "Right panel content", slug: "right_body", type: "portableText" },
      { label: "Show feedback form", slug: "show_feedback_form", type: "boolean" },
      { label: "Feedback section ID", slug: "feedback_id", type: "string" },
      { label: "Feedback form heading", slug: "feedback_title", type: "string" },
      { label: "Feedback form action URL", slug: "feedback_action", type: "url" },
      { label: "Show map embed", slug: "show_map", type: "boolean" },
      { label: "Google Maps embed URL", slug: "map_embed_url", type: "url" },
      { label: "Map iframe accessible title", slug: "map_title", type: "string" },
    ],
  },
];
