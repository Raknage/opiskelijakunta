const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  apos: "'",
  gt: ">",
  hellip: "…",
  laquo: "«",
  ldquo: "“",
  lsquo: "‘",
  lt: "<",
  mdash: "—",
  nbsp: " ",
  ndash: "–",
  quot: '"',
  raquo: "»",
  rdquo: "”",
  rsquo: "’",
  shy: "",
};

const BLOCK_TAG_RE =
  /<\/?(?:article|blockquote|div|footer|h[1-6]|header|hr|li|ol|p|section|td|th|tr|ul)\b[^>]*>/gi;

function decodeHtmlEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity: string) => {
    if (entity.startsWith("#x") || entity.startsWith("#X")) {
      const code = Number.parseInt(entity.slice(2), 16);
      return !Number.isNaN(code) && code > 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    }

    if (entity.startsWith("#")) {
      const code = Number.parseInt(entity.slice(1), 10);
      return !Number.isNaN(code) && code > 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    }

    return NAMED_ENTITIES[entity] ?? NAMED_ENTITIES[entity.toLowerCase()] ?? match;
  });
}

export function createExcerpt(html: string, maxLength: number): string {
  if (maxLength <= 0) {
    return "";
  }

  const plainText = decodeHtmlEntities(
    html
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(BLOCK_TAG_RE, " ")
      .replace(/<[^>]*>/g, ""),
  )
    .replace(/[\s\u00A0]+/g, " ")
    .trim();

  if (plainText.length <= maxLength) {
    return plainText;
  }

  let truncated = plainText.slice(0, maxLength);
  const nextChar = plainText[maxLength];

  if (nextChar && !/\s/.test(nextChar)) {
    const lastSpace = truncated.lastIndexOf(" ");
    if (lastSpace > 0) {
      truncated = truncated.slice(0, lastSpace);
    }
  }

  return `${truncated.replace(/[\s.,;:\-–—]+$/, "")}…`;
}
