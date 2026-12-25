/**
 * EmDash CMS schema definitions: 13 modular layout block types + 4 collections.
 */

export const BLOCK_TYPE_SLUGS = [
  "hero",
  "page_nav",
  "feature_cards",
  "split_section",
  "stat_panel",
  "accordion_section",
  "people_gallery",
  "partners_gallery",
  "carousel_section",
  "recent_blogs",
  "instagram_feed",
  "rich_text_section",
  "contact_embed",
];

export const PEOPLE_GROUPS = ["hallitus", "henkilokunta", "edustajisto", "hairintayhdyshenkilo"];

export const blockTypes = [
  {
    slug: "hero",
    label: "Hero",
    description: "Page or homepage hero banner with background image and heading.",
    icon: "image",
    category: "Layout",
    currentVersion: 1,
    versions: [
      {
        version: 1,
        fields: [
          { slug: "title", label: "Title", type: "string", required: true },
          {
            slug: "variant",
            label: "Variant",
            type: "select",
            defaultValue: "page",
            validation: { options: ["page", "home"] },
          },
          { slug: "image", label: "Background image (Media)", type: "image" },
          { slug: "image_url", label: "Background image URL", type: "url" },
          { slug: "overlay", label: "Gradient overlay", type: "boolean" },
        ],
      },
    ],
  },
  {
    slug: "page_nav",
    label: "Page Navigation",
    description: "In-page section anchor navigation bar.",
    icon: "list",
    category: "Navigation",
    currentVersion: 1,
    versions: [
      {
        version: 1,
        fields: [
          {
            slug: "items",
            label: "Anchor links (leave empty to use page submenu)",
            type: "repeater",
            validation: {
              subFields: [
                { slug: "label", label: "Label", type: "string", required: true },
                { slug: "href", label: "Anchor or URL", type: "string", required: true },
                { slug: "external", label: "Open in new tab", type: "boolean" },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    slug: "feature_cards",
    label: "Feature Cards Panel",
    description: "Elevated panel with icon highlight cards and CTA buttons.",
    icon: "layout-grid",
    category: "Layout",
    currentVersion: 1,
    versions: [
      {
        version: 1,
        fields: [
          { slug: "overlap", label: "Overlap hero banner", type: "boolean", defaultValue: true },
          {
            slug: "cards",
            label: "Cards",
            type: "repeater",
            validation: {
              subFields: [
                {
                  slug: "icon",
                  label: "Icon",
                  type: "select",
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
                },
                { slug: "title", label: "Title", type: "string", required: true },
                { slug: "description", label: "Description", type: "text" },
                { slug: "cta_label", label: "Button label", type: "string" },
                { slug: "cta_href", label: "Button link", type: "string" },
                { slug: "cta_external", label: "Open in new tab", type: "boolean" },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    slug: "split_section",
    label: "Split Section",
    description: "Two-column content section with image, people gallery, accordion, or carousel.",
    icon: "columns",
    category: "Layout",
    currentVersion: 1,
    versions: [
      {
        version: 1,
        fields: [
          { slug: "section_id", label: "Anchor ID", type: "string" },
          { slug: "title", label: "Heading", type: "string" },
          { slug: "body", label: "Content", type: "portableText" },
          {
            slug: "checklist_items",
            label: "Checklist items (optional)",
            type: "repeater",
            validation: {
              subFields: [{ slug: "text", label: "Item text", type: "text", required: true }],
            },
          },
          { slug: "cta_label", label: "CTA button label", type: "string" },
          { slug: "cta_href", label: "CTA button link", type: "string" },
          { slug: "cta_external", label: "Open CTA in new tab", type: "boolean" },
          {
            slug: "media_mode",
            label: "Media column type",
            type: "select",
            defaultValue: "image",
            validation: { options: ["image", "people", "accordion", "carousel", "none"] },
          },
          { slug: "image", label: "Image (Media)", type: "image" },
          { slug: "image_url", label: "Image URL", type: "url" },
          { slug: "image_alt", label: "Image alt text", type: "string" },
          {
            slug: "people_group",
            label: "People group (when Media type = people)",
            type: "select",
            validation: { options: PEOPLE_GROUPS },
          },
          { slug: "media_heading", label: "Media column heading", type: "string" },
          { slug: "accordion_group", label: "Accordion group name", type: "string" },
          {
            slug: "accordion_items",
            label: "Accordion items (when Media type = accordion)",
            type: "repeater",
            validation: {
              subFields: [
                { slug: "title", label: "Title", type: "string", required: true },
                {
                  slug: "content",
                  label: "Content (Markdown supported)",
                  type: "text",
                  required: true,
                },
              ],
            },
          },
          {
            slug: "carousel_slides",
            label: "Carousel slides (when Media type = carousel)",
            type: "repeater",
            validation: {
              subFields: [
                { slug: "image", label: "Image (Media)", type: "image" },
                { slug: "image_url", label: "Image URL (fallback)", type: "url" },
                { slug: "alt", label: "Alt text", type: "string" },
                { slug: "href", label: "Link URL", type: "string" },
                { slug: "external", label: "Open in new tab", type: "boolean" },
              ],
            },
          },
          { slug: "reverse", label: "Media on right (desktop)", type: "boolean" },
          {
            slug: "align",
            label: "Vertical alignment",
            type: "select",
            defaultValue: "center",
            validation: { options: ["center", "start"] },
          },
          {
            slug: "media_width",
            label: "Media column width",
            type: "select",
            defaultValue: "half",
            validation: { options: ["half", "third", "two-thirds"] },
          },
          {
            slug: "surface",
            label: "Surface style",
            type: "select",
            defaultValue: "elevated",
            validation: { options: ["elevated", "default", "brand", "none"] },
          },
        ],
      },
    ],
  },
  {
    slug: "stat_panel",
    label: "Statistics Panel",
    description: "Key metrics highlight panel.",
    icon: "bar-chart",
    category: "Content",
    currentVersion: 1,
    versions: [
      {
        version: 1,
        fields: [
          {
            slug: "items",
            label: "Statistics",
            type: "repeater",
            validation: {
              subFields: [
                { slug: "value", label: "Value (e.g. 1600+)", type: "string", required: true },
                { slug: "label", label: "Label", type: "string", required: true },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    slug: "accordion_section",
    label: "Accordion / Collapsible Grid",
    description: "Expandable collapsible items in 1, 2, or 3 columns.",
    icon: "chevrons-down",
    category: "Content",
    currentVersion: 1,
    versions: [
      {
        version: 1,
        fields: [
          { slug: "section_id", label: "Anchor ID", type: "string" },
          { slug: "title", label: "Optional section heading", type: "string" },
          {
            slug: "columns",
            label: "Columns",
            type: "select",
            defaultValue: "3",
            validation: { options: ["1", "2", "3"] },
          },
          {
            slug: "width",
            label: "Container width",
            type: "select",
            defaultValue: "default",
            validation: { options: ["default", "narrow"] },
          },
          { slug: "group_name", label: "Exclusive accordion group name", type: "string" },
          {
            slug: "items",
            label: "Collapsible items",
            type: "repeater",
            validation: {
              subFields: [
                { slug: "title", label: "Title", type: "string", required: true },
                {
                  slug: "content",
                  label: "Content (Markdown supported)",
                  type: "text",
                  required: true,
                },
              ],
            },
          },
        ],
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
    currentVersion: 1,
    versions: [
      {
        version: 1,
        fields: [
          { slug: "section_id", label: "Anchor ID", type: "string" },
          {
            slug: "group",
            label: "People group",
            type: "select",
            required: true,
            validation: { options: PEOPLE_GROUPS },
          },
          { slug: "contained", label: "Contained width", type: "boolean", defaultValue: true },
        ],
      },
    ],
  },
  {
    slug: "partners_gallery",
    label: "Partners Gallery",
    description: "Displays partner associations from the Partners collection.",
    icon: "handshake",
    category: "Collections",
    currentVersion: 1,
    versions: [
      {
        version: 1,
        fields: [
          { slug: "section_id", label: "Anchor ID", type: "string" },
          {
            slug: "category",
            label: "Partner category",
            type: "string",
            defaultValue: "kumppaniyhdistykset",
          },
        ],
      },
    ],
  },
  {
    slug: "carousel_section",
    label: "Carousel Strip",
    description: "Image carousel strip (e.g. partner logos).",
    icon: "gallery-horizontal",
    category: "Media",
    currentVersion: 1,
    versions: [
      {
        version: 1,
        fields: [
          { slug: "section_id", label: "Anchor ID", type: "string" },
          {
            slug: "variant",
            label: "Variant",
            type: "select",
            defaultValue: "strip",
            validation: { options: ["strip", "single"] },
          },
          { slug: "buttons", label: "Show navigation arrows", type: "boolean", defaultValue: true },
          { slug: "delay", label: "Autoplay delay (ms)", type: "integer", defaultValue: 3000 },
          {
            slug: "surface",
            label: "Surface style",
            type: "select",
            defaultValue: "default",
            validation: { options: ["default", "elevated", "none"] },
          },
          {
            slug: "slides",
            label: "Slides",
            type: "repeater",
            validation: {
              subFields: [
                { slug: "image", label: "Image (Media)", type: "image" },
                { slug: "image_url", label: "Image URL (fallback)", type: "url" },
                { slug: "alt", label: "Alt text", type: "string" },
                { slug: "href", label: "Link URL", type: "string" },
                { slug: "external", label: "Open in new tab", type: "boolean" },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    slug: "recent_blogs",
    label: "Recent News & Blog Posts",
    description: "Shows the latest localized blog posts with an optional intro heading.",
    icon: "newspaper",
    category: "Collections",
    currentVersion: 1,
    versions: [
      {
        version: 1,
        fields: [
          { slug: "section_id", label: "Anchor ID", type: "string" },
          { slug: "heading", label: "Optional section heading", type: "string" },
          { slug: "intro", label: "Optional intro text", type: "text" },
          { slug: "limit", label: "Number of posts", type: "integer", defaultValue: 3 },
          { slug: "show_cta", label: "Show View All button", type: "boolean", defaultValue: true },
          { slug: "cta_label", label: "Custom CTA label", type: "string" },
          { slug: "cta_href", label: "Custom CTA link", type: "string" },
        ],
      },
    ],
  },
  {
    slug: "instagram_feed",
    label: "Instagram Feed",
    description: "Server Island Instagram feed with graceful fallback.",
    icon: "instagram",
    category: "Social",
    currentVersion: 1,
    versions: [
      {
        version: 1,
        fields: [
          { slug: "section_id", label: "Anchor ID", type: "string" },
          { slug: "limit", label: "Number of posts", type: "integer", defaultValue: 6 },
          { slug: "title", label: "Custom heading", type: "string" },
          {
            slug: "handle",
            label: "Instagram handle",
            type: "string",
            defaultValue: "opiskelijakunta_tuo",
          },
          { slug: "show_cta", label: "Show Follow button", type: "boolean", defaultValue: true },
        ],
      },
    ],
  },
  {
    slug: "rich_text_section",
    label: "Rich Text Section",
    description: "Full-width or narrow prose section with optional CTA buttons.",
    icon: "file-text",
    category: "Content",
    currentVersion: 1,
    versions: [
      {
        version: 1,
        fields: [
          { slug: "section_id", label: "Anchor ID", type: "string" },
          { slug: "title", label: "Heading", type: "string" },
          { slug: "body", label: "Body", type: "portableText", required: true },
          {
            slug: "width",
            label: "Width",
            type: "select",
            defaultValue: "default",
            validation: { options: ["default", "narrow", "wide"] },
          },
          {
            slug: "surface",
            label: "Surface",
            type: "select",
            defaultValue: "none",
            validation: { options: ["none", "default", "elevated", "brand"] },
          },
          {
            slug: "padding",
            label: "Padding",
            type: "select",
            defaultValue: "md",
            validation: { options: ["sm", "md", "lg"] },
          },
          { slug: "centered", label: "Center align text", type: "boolean" },
          {
            slug: "buttons",
            label: "Action buttons",
            type: "repeater",
            validation: {
              subFields: [
                { slug: "label", label: "Label", type: "string", required: true },
                { slug: "href", label: "Link", type: "string", required: true },
                { slug: "external", label: "Open in new tab", type: "boolean" },
              ],
            },
          },
        ],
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
    currentVersion: 1,
    versions: [
      {
        version: 1,
        fields: [
          { slug: "section_id", label: "Anchor ID", type: "string" },
          { slug: "left_id", label: "Left panel ID", type: "string" },
          { slug: "left_title", label: "Left panel title", type: "string" },
          { slug: "left_body", label: "Left panel content", type: "portableText" },
          { slug: "right_id", label: "Right panel ID", type: "string" },
          { slug: "right_title", label: "Right panel title", type: "string" },
          { slug: "right_body", label: "Right panel content", type: "portableText" },
          { slug: "show_feedback_form", label: "Show feedback form", type: "boolean" },
          { slug: "feedback_id", label: "Feedback section ID", type: "string" },
          { slug: "feedback_title", label: "Feedback form heading", type: "string" },
          { slug: "feedback_action", label: "Feedback form action URL", type: "url" },
          { slug: "show_map", label: "Show map embed", type: "boolean" },
          { slug: "map_embed_url", label: "Google Maps embed URL", type: "url" },
          { slug: "map_title", label: "Map iframe accessible title", type: "string" },
        ],
      },
    ],
  },
];

export const collections = [
  {
    slug: "pages",
    label: "Pages",
    labelSingular: "Page",
    description: "Modular block-based pages in Finnish and English.",
    icon: "file-text",
    sortOrder: 1,
    titleField: "title",
    urlPattern: "/{slug}",
    supports: ["drafts", "revisions", "preview", "search", "seo"],
    admin: {
      listColumns: ["page_key", "nav_order", "show_in_nav"],
    },
    fields: [
      { slug: "title", label: "Title", type: "string", required: true, searchable: true },
      {
        slug: "page_key",
        label: "Page Key",
        type: "string",
        required: true,
        translatable: false,
        indexed: true,
      },
      { slug: "description", label: "Meta Description", type: "text", searchable: true },
      {
        slug: "nav_order",
        label: "Navigation Order",
        type: "integer",
        translatable: false,
        defaultValue: 99,
      },
      {
        slug: "show_in_nav",
        label: "Show in Main Navigation",
        type: "boolean",
        translatable: false,
        defaultValue: true,
      },
      {
        slug: "submenu",
        label: "Submenu / Page Anchors",
        type: "repeater",
        validation: {
          subFields: [
            { slug: "label", label: "Label", type: "string", required: true },
            { slug: "href", label: "Anchor (#id) or URL", type: "string", required: true },
            { slug: "external", label: "External link", type: "boolean" },
          ],
        },
      },
      {
        slug: "layout",
        label: "Page Layout Blocks",
        type: "blocks",
        validation: {
          allowedTypes: BLOCK_TYPE_SLUGS,
        },
      },
    ],
  },
  {
    slug: "posts",
    label: "News & Blog",
    labelSingular: "Post",
    description: "News articles and blog posts in Finnish and English.",
    icon: "newspaper",
    sortOrder: 2,
    titleField: "title",
    dateField: "published_date",
    urlPattern: "/blogi/{slug}",
    supports: ["drafts", "revisions", "preview", "search", "seo"],
    fields: [
      { slug: "title", label: "Title", type: "string", required: true, searchable: true },
      { slug: "excerpt", label: "Excerpt", type: "text", searchable: true },
      {
        slug: "published_date",
        label: "Published Date",
        type: "datetime",
        required: true,
        translatable: false,
        indexed: true,
      },
      {
        slug: "featured_image",
        label: "Featured Image (Media)",
        type: "image",
        translatable: false,
      },
      { slug: "featured_image_url", label: "Featured Image URL", type: "url", translatable: false },
      { slug: "featured_image_alt", label: "Featured Image Alt Text", type: "string" },
      { slug: "content", label: "Content", type: "portableText", required: true, searchable: true },
    ],
  },
  {
    slug: "people",
    label: "People",
    labelSingular: "Person",
    description:
      "Board members, staff, representative council chairs, and harassment contact persons.",
    icon: "users",
    sortOrder: 3,
    titleField: "name",
    routable: false,
    supports: ["drafts", "revisions", "search"],
    admin: {
      listColumns: ["title", "role", "email"],
    },
    fields: [
      {
        slug: "name",
        label: "Name",
        type: "string",
        required: true,
        translatable: false,
        searchable: true,
      },
      {
        slug: "groups",
        label: "Groups",
        type: "multiSelect",
        required: true,
        translatable: false,
        validation: { options: PEOPLE_GROUPS },
      },
      { slug: "title", label: "Title", type: "string", required: true, searchable: true },
      { slug: "role", label: "Responsibility / Role", type: "string", searchable: true },
      { slug: "email", label: "Email", type: "string", translatable: false },
      { slug: "phone", label: "Phone", type: "string", translatable: false },
      { slug: "image", label: "Portrait (Media)", type: "image", translatable: false },
      { slug: "image_url", label: "Portrait URL", type: "url", translatable: false },
      {
        slug: "sort_order",
        label: "Sort Order",
        type: "integer",
        translatable: false,
        defaultValue: 100,
      },
    ],
  },
  {
    slug: "partners",
    label: "Partners",
    labelSingular: "Partner",
    description: "Partner student associations and collaborating organizations.",
    icon: "handshake",
    sortOrder: 4,
    titleField: "name",
    routable: false,
    supports: ["drafts", "revisions", "search"],
    admin: {
      listColumns: ["category", "link"],
    },
    fields: [
      {
        slug: "name",
        label: "Name",
        type: "string",
        required: true,
        translatable: false,
        searchable: true,
      },
      {
        slug: "category",
        label: "Category",
        type: "string",
        required: true,
        translatable: false,
        defaultValue: "kumppaniyhdistykset",
      },
      { slug: "link", label: "Website URL", type: "url", translatable: false },
      { slug: "image", label: "Logo (Media)", type: "image", translatable: false },
      { slug: "image_url", label: "Logo Path or URL", type: "string", translatable: false },
      {
        slug: "sort_order",
        label: "Sort Order",
        type: "integer",
        translatable: false,
        defaultValue: 100,
      },
    ],
  },
];
