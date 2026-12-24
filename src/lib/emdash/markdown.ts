/**
 * Lightweight, XSS-safe markdown renderer for accordion/repeater text fields.
 * Supports paragraphs, hard line breaks, unordered lists (`- ` or `• `),
 * **bold**, *italic*, and [label](url) links (including mailto: and /documents/).
 */

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return true;
  if (trimmed.startsWith("mailto:") || trimmed.startsWith("tel:")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function renderInline(line: string, linkClass: string): string {
  const escaped = escapeHtml(line);

  // Links: [label](url)
  const withLinks = escaped.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_match, label: string, rawUrl: string) => {
      const url = rawUrl.replaceAll("&amp;", "&").trim();
      if (!isSafeUrl(url)) return label;
      const external = url.startsWith("http://") || url.startsWith("https://");
      const targetAttr = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      const encodedHref = escapeHtml(url);
      return `<a href="${encodedHref}" class="${linkClass}"${targetAttr}>${label}</a>`;
    },
  );

  // Bold: **text**
  const withBold = withLinks.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  // Italic: *text*
  return withBold.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");
}

export function renderSimpleMarkdown(source: string, options: { linkClass?: string } = {}): string {
  const linkClass = options.linkClass ?? "text-brand-accent font-semibold underline";
  const normalized = source.replaceAll("\r\n", "\n").trim();
  if (!normalized) return "";

  const blocks = normalized.split(/\n{2,}/);
  const htmlParts: string[] = [];

  for (const block of blocks) {
    const lines = block.split("\n").map((l) => l.trimEnd());
    const nonEmpty = lines.filter((l) => l.trim().length > 0);
    if (nonEmpty.length === 0) continue;

    const isList = nonEmpty.every((l) => /^[-•*]\s+/.test(l.trim()));
    if (isList) {
      const items = nonEmpty
        .map((l) => l.trim().replace(/^[-•*]\s+/, ""))
        .map((item) => `<li>${renderInline(item, linkClass)}</li>`)
        .join("");
      htmlParts.push(`<ul class="list-disc pl-5 space-y-1">${items}</ul>`);
    } else {
      const joined = nonEmpty.map((l) => renderInline(l, linkClass)).join("<br />");
      htmlParts.push(`<p>${joined}</p>`);
    }
  }

  return htmlParts.join("\n");
}
