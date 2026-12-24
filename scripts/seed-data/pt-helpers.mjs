/**
 * Portable Text and EmDash block builders for generating valid `.emdash/seed.json`.
 */

let keySeq = 0;

export function resetKeySeq() {
  keySeq = 0;
}

export function nextKey(prefix = "k") {
  keySeq += 1;
  return `${prefix}_${keySeq.toString(36)}`;
}

/**
 * Create a Portable Text span.
 */
export function span(text, marks = []) {
  return {
    _type: "span",
    _key: nextKey("sp"),
    text,
    marks,
  };
}

/**
 * Create a Portable Text block from either a plain string or an array of segments:
 *   - string => plain text
 *   - { text, strong?, em?, href?, blank? } => marked span (with link markDef if href is set)
 */
export function ptBlock(content, options = {}) {
  const { style = "normal", listItem, level } = options;
  const segments = Array.isArray(content) ? content : [content];
  const children = [];
  const markDefs = [];

  for (const seg of segments) {
    if (typeof seg === "string") {
      children.push(span(seg));
      continue;
    }

    const marks = [];
    if (seg.strong) marks.push("strong");
    if (seg.em) marks.push("em");
    if (seg.href) {
      const defKey = nextKey("lnk");
      markDefs.push({
        _type: "link",
        _key: defKey,
        href: seg.href,
        ...(seg.blank ? { blank: true } : {}),
      });
      marks.push(defKey);
    }
    children.push(span(seg.text, marks));
  }

  return {
    _type: "block",
    _key: nextKey("pt"),
    style,
    markDefs,
    children,
    ...(listItem ? { listItem } : {}),
    ...(level ? { level } : {}),
  };
}

export function ptParagraphs(paragraphs) {
  return paragraphs.map((p) => ptBlock(p));
}

export function ptList(items, level = 1) {
  return items.map((item) => ptBlock(item, { listItem: "bullet", level }));
}

export function block(type, fields) {
  return {
    _type: type,
    _version: 1,
    _key: nextKey("blk"),
    ...fields,
  };
}
