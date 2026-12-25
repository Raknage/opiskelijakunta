#!/usr/bin/env node
/**
 * Parses a WordPress WXR XML export, downloads all referenced attachment images,
 * uploads them to EmDash Media Library (deduplicated by filename/SHA-1),
 * and imports all published posts as EmDash Portable Text entries.
 *
 * Usage:
 *   node scripts/import-wp-wxr.mjs <path-to-export.xml> [--url http://localhost:4321] [--dry-run] [--concurrency 4]
 */

import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, extname, join } from "node:path";

const NAMED_ENTITIES = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  hellip: "…",
  euro: "€",
  copy: "©",
  reg: "®",
  auml: "ä",
  Auml: "Ä",
  ouml: "ö",
  Ouml: "Ö",
  aring: "å",
  Aring: "Å",
};

function decodeEntities(str) {
  if (!str) return "";
  return str.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, code) => {
    if (code.startsWith("#x") || code.startsWith("#X")) {
      const cp = Number.parseInt(code.slice(2), 16);
      return Number.isFinite(cp) ? String.fromCodePoint(cp) : match;
    }
    if (code.startsWith("#")) {
      const cp = Number.parseInt(code.slice(1), 10);
      return Number.isFinite(cp) ? String.fromCodePoint(cp) : match;
    }
    return NAMED_ENTITIES[code] ?? match;
  });
}

function extractTag(xml, tagName) {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const cdataRe = new RegExp(`<${escaped}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${escaped}>`);
  const cdataMatch = xml.match(cdataRe);
  if (cdataMatch) return cdataMatch[1];

  const plainRe = new RegExp(`<${escaped}[^>]*>([\\s\\S]*?)<\\/${escaped}>`);
  const plainMatch = xml.match(plainRe);
  return plainMatch ? decodeEntities(plainMatch[1].trim()) : "";
}

function extractMeta(itemXml, key) {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(
    `<wp:postmeta>\\s*<wp:meta_key>(?:<!\\[CDATA\\[)?${escaped}(?:\\]\\]>)?</wp:meta_key>\\s*<wp:meta_value>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</wp:meta_value>\\s*</wp:postmeta>`,
  );
  const m = itemXml.match(re);
  return m ? m[1].trim() : "";
}

function parseWxr(xmlPath) {
  const xml = readFileSync(xmlPath, "utf8");
  const rawItems = xml
    .split("<item>")
    .slice(1)
    .map((chunk) => chunk.split("</item>")[0]);

  const attachments = new Map();
  const posts = [];

  for (const item of rawItems) {
    const postType = extractTag(item, "wp:post_type");
    const status = extractTag(item, "wp:status");
    const wpId = extractTag(item, "wp:post_id");

    if (postType === "attachment") {
      const url = extractTag(item, "wp:attachment_url");
      if (!url) continue;
      const title = decodeEntities(extractTag(item, "title")).trim();
      const alt = decodeEntities(extractMeta(item, "_wp_attachment_image_alt")).trim() || title;
      attachments.set(wpId, {
        wpId,
        url,
        title,
        alt,
      });
      continue;
    }

    if (postType === "post" && status === "publish") {
      const title = decodeEntities(extractTag(item, "title")).trim();
      const slug = decodeEntities(extractTag(item, "wp:post_name")).trim() || `post-${wpId}`;
      const dateGmt = extractTag(item, "wp:post_date_gmt");
      const dateLocal = extractTag(item, "wp:post_date");
      const rawDate =
        dateGmt && !dateGmt.startsWith("0000-00-00")
          ? `${dateGmt.replace(" ", "T")}Z`
          : `${dateLocal.replace(" ", "T")}+02:00`;
      const parsedDate = new Date(rawDate);
      const publishedDate = Number.isNaN(parsedDate.valueOf())
        ? new Date().toISOString()
        : parsedDate.toISOString();

      const excerpt = decodeEntities(extractTag(item, "excerpt:encoded")).trim();
      const contentHtml = extractTag(item, "content:encoded");
      const thumbnailId = extractMeta(item, "_thumbnail_id");

      posts.push({
        wpId,
        title,
        slug,
        publishedDate,
        excerpt,
        contentHtml,
        thumbnailId: thumbnailId || null,
      });
    }
  }

  return { attachments, posts };
}

function detectLocale(post) {
  // Pure English posts (not bilingual "FI / EN" statements)
  const title = post.title;
  const hasFinnishChars = /[äöåÄÖÅ]/.test(title);
  const looksEnglish =
    /\b(the|government|proposal|student|students|application|election|welcome|statement|release)\b/i.test(
      title,
    );
  const looksBilingual = title.includes("/") && hasFinnishChars;
  if (!hasFinnishChars && looksEnglish && !looksBilingual) {
    return "en";
  }
  return "fi";
}

let keyCounter = 0;
function makeKey(prefix) {
  keyCounter += 1;
  return `${prefix}_${keyCounter.toString(36)}`;
}

function parseInlineHtml(html) {
  const cleaned = html
    .replace(/\r\n/g, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?(?:span|div|figure)[^>]*>/gi, "");

  const tokenRe = /(<\/?(?:strong|b|em|i|a)\b[^>]*>)/gi;
  const parts = cleaned.split(tokenRe);

  const markDefs = [];
  let strongDepth = 0;
  let emDepth = 0;
  const linkStack = [];
  const rawSpans = [];

  for (const part of parts) {
    if (!part) continue;

    if (part.startsWith("<")) {
      const lower = part.toLowerCase();
      if (/^<(?:strong|b)\b/.test(lower)) {
        strongDepth += 1;
      } else if (/^<\/(?:strong|b)>/.test(lower)) {
        strongDepth = Math.max(0, strongDepth - 1);
      } else if (/^<(?:em|i)\b/.test(lower)) {
        emDepth += 1;
      } else if (/^<\/(?:em|i)>/.test(lower)) {
        emDepth = Math.max(0, emDepth - 1);
      } else if (/^<a\b/.test(lower)) {
        const hrefMatch = part.match(/href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        const href = decodeEntities(
          (hrefMatch?.[1] ?? hrefMatch?.[2] ?? hrefMatch?.[3] ?? "").trim(),
        );
        if (href) {
          const defKey = makeKey("lnk");
          const isExternal = /^https?:\/\//i.test(href) && !href.includes("opiskelijakunta.net");
          markDefs.push({
            _type: "link",
            _key: defKey,
            href,
            ...(isExternal ? { blank: true } : {}),
          });
          linkStack.push(defKey);
        } else {
          linkStack.push(null);
        }
      } else if (lower.startsWith("</a>")) {
        linkStack.pop();
      }
      continue;
    }

    // Strip any stray unknown HTML tags and decode entities
    const text = decodeEntities(part.replace(/<[^>]+>/g, ""));
    if (!text) continue;

    const marks = [];
    if (strongDepth > 0) marks.push("strong");
    if (emDepth > 0) marks.push("em");
    const activeLink = [...linkStack].reverse().find(Boolean);
    if (activeLink) marks.push(activeLink);

    // Merge adjacent spans with identical marks
    const prev = rawSpans[rawSpans.length - 1];
    if (prev && prev.marks.join("|") === marks.join("|")) {
      prev.text += text;
    } else {
      rawSpans.push({
        _type: "span",
        _key: makeKey("sp"),
        text,
        marks,
      });
    }
  }

  // Trim leading/trailing whitespace on first/last spans
  while (rawSpans.length > 0 && rawSpans[0].text.trim() === "") {
    rawSpans.shift();
  }
  while (rawSpans.length > 0 && rawSpans[rawSpans.length - 1].text.trim() === "") {
    rawSpans.pop();
  }
  if (rawSpans.length > 0) {
    rawSpans[0].text = rawSpans[0].text.replace(/^\s+/, "");
    rawSpans[rawSpans.length - 1].text = rawSpans[rawSpans.length - 1].text.replace(/\s+$/, "");
  }

  return { children: rawSpans, markDefs };
}

function makePtBlock(html, options = {}) {
  const { style = "normal", listItem, level } = options;
  const { children, markDefs } = parseInlineHtml(html);
  if (children.length === 0) return null;

  return {
    _type: "block",
    _key: makeKey("pt"),
    style,
    markDefs,
    children,
    ...(listItem ? { listItem } : {}),
    ...(level ? { level } : {}),
  };
}

function htmlToPortableText(rawHtml, fallbackText = "") {
  const blocks = [];
  if (!rawHtml || !rawHtml.trim()) {
    return [
      {
        _type: "block",
        _key: makeKey("pt"),
        style: "normal",
        markDefs: [],
        children: [{ _type: "span", _key: makeKey("sp"), text: fallbackText || "—", marks: [] }],
      },
    ];
  }

  // Normalize line endings and strip WP block comments
  let src = rawHtml.replace(/\r\n/g, "\n").replace(/<!--\s*\/?wp:[\s\S]*?-->/g, "\n");

  // Convert <figure class="wp-block-embed">...URL...</figure> to a clickable link paragraph
  src = src.replace(
    /<figure[^>]*class="[^"]*wp-block-embed[^"]*"[^>]*>([\s\S]*?)<\/figure>/gi,
    (_, inner) => {
      const url = decodeEntities(inner.replace(/<[^>]+>/g, "")).trim();
      if (/^https?:\/\//i.test(url)) {
        return `\n<p><a href="${url}">${url}</a></p>\n`;
      }
      return `\n<p>${url}</p>\n`;
    },
  );

  // Tokenize top-level block elements vs loose text chunks (wpautop style)
  const blockRe =
    /(<ul\b[^>]*>[\s\S]*?<\/ul>|<ol\b[^>]*>[\s\S]*?<\/ol>|<p\b[^>]*>[\s\S]*?<\/p>|<h[1-6]\b[^>]*>[\s\S]*?<\/h[1-6]>|<blockquote\b[^>]*>[\s\S]*?<\/blockquote>)/gi;

  const segments = src.split(blockRe);

  for (const seg of segments) {
    if (!seg || !seg.trim()) continue;
    const trimmed = seg.trim();

    if (/^<ul\b/i.test(trimmed)) {
      for (const liMatch of trimmed.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
        const blk = makePtBlock(liMatch[1], { listItem: "bullet", level: 1 });
        if (blk) blocks.push(blk);
      }
      continue;
    }

    if (/^<ol\b/i.test(trimmed)) {
      for (const liMatch of trimmed.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
        const blk = makePtBlock(liMatch[1], { listItem: "number", level: 1 });
        if (blk) blocks.push(blk);
      }
      continue;
    }

    const headingMatch = trimmed.match(/^<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>$/i);
    if (headingMatch) {
      const blk = makePtBlock(headingMatch[2], { style: headingMatch[1].toLowerCase() });
      if (blk) blocks.push(blk);
      continue;
    }

    const bqMatch = trimmed.match(/^<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>$/i);
    if (bqMatch) {
      const inner = bqMatch[1].replace(/<\/?p[^>]*>/gi, "\n");
      for (const para of inner.split(/\n{2,}/)) {
        const blk = makePtBlock(para, { style: "blockquote" });
        if (blk) blocks.push(blk);
      }
      continue;
    }

    const pMatch = trimmed.match(/^<p\b[^>]*>([\s\S]*?)<\/p>$/i);
    if (pMatch) {
      const blk = makePtBlock(pMatch[1]);
      if (blk) blocks.push(blk);
      continue;
    }

    // Plain wpautop text separated by blank lines
    for (const para of trimmed.split(/\n{2,}/)) {
      if (!para.trim()) continue;
      const blk = makePtBlock(para);
      if (blk) blocks.push(blk);
    }
  }

  if (blocks.length === 0) {
    blocks.push({
      _type: "block",
      _key: makeKey("pt"),
      style: "normal",
      markDefs: [],
      children: [{ _type: "span", _key: makeKey("sp"), text: fallbackText || "—", marks: [] }],
    });
  }

  return blocks;
}

function portableTextToExcerpt(blocks, maxLen = 240) {
  const plain = blocks
    .map((b) => (b.children ?? []).map((c) => c.text ?? "").join(""))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= maxLen) return plain;
  return `${plain.slice(0, maxLen - 1).trimEnd()}…`;
}

function runEmDashCli(args, stdinText) {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn("pnpm", ["exec", "emdash", ...args], {
      stdio: ["pipe", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => {
      stdout += d.toString();
    });
    child.stderr.on("data", (d) => {
      stderr += d.toString();
    });
    child.on("error", rejectPromise);
    child.on("close", (code) => {
      if (code === 0) {
        resolvePromise({ stdout, stderr });
      } else {
        rejectPromise(
          new Error(`emdash ${args.join(" ")} failed (exit ${code}): ${stderr || stdout}`),
        );
      }
    });
    if (stdinText !== undefined) {
      child.stdin.write(stdinText);
    }
    child.stdin.end();
  });
}

function sanitizeFilename(urlStr, wpId) {
  try {
    const pathname = decodeURIComponent(new URL(encodeURI(decodeURI(urlStr))).pathname);
    const base = basename(pathname);
    if (base && base.includes(".")) return base;
  } catch {
    // fallback below
  }
  const ext = extname(urlStr.split("?")[0]) || ".jpg";
  return `wp-media-${wpId}${ext}`;
}

async function main() {
  const args = process.argv.slice(2);
  let xmlPath = "";
  let baseUrl = "http://localhost:4321";
  let dryRun = false;
  let concurrency = 4;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--url" && args[i + 1]) {
      baseUrl = args[++i];
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--concurrency" && args[i + 1]) {
      concurrency = Math.max(1, Number.parseInt(args[++i], 10) || 4);
    } else if (!arg.startsWith("--") && !xmlPath) {
      xmlPath = arg;
    }
  }

  if (!xmlPath || !existsSync(xmlPath)) {
    console.error(
      "Usage: node scripts/import-wp-wxr.mjs <path-to-export.xml> [--url http://localhost:4321] [--dry-run]",
    );
    process.exit(1);
  }

  console.log(`Parsing ${xmlPath}...`);
  const { attachments, posts } = parseWxr(xmlPath);
  console.log(`Found ${posts.length} published posts and ${attachments.size} attachments.`);

  if (dryRun) {
    const sample = posts.slice(0, 3).map((p) => {
      const blocks = htmlToPortableText(p.contentHtml, p.title);
      return {
        slug: p.slug,
        locale: detectLocale(p),
        title: p.title,
        publishedDate: p.publishedDate,
        thumbnailUrl: p.thumbnailId ? attachments.get(p.thumbnailId)?.url : null,
        blockCount: blocks.length,
        excerpt: p.excerpt || portableTextToExcerpt(blocks),
      };
    });
    console.log("Dry-run sample:", JSON.stringify(sample, null, 2));
    return;
  }

  // 1. Load existing EmDash media for deduplication
  console.log(`Fetching existing media from ${baseUrl}...`);
  const mediaListRes = await runEmDashCli([
    "media",
    "list",
    "--url",
    baseUrl,
    "--limit",
    "500",
    "--json",
  ]).catch(() => runEmDashCli(["media", "list", "--url", baseUrl, "--json"]));
  const existingMedia = JSON.parse(mediaListRes.stdout).items ?? [];
  const mediaByHash = new Map();
  const mediaByFilename = new Map();
  for (const item of existingMedia) {
    if (item.contentHash) mediaByHash.set(item.contentHash, item);
    if (item.filename) mediaByFilename.set(item.filename, item);
  }
  console.log(`Existing media in EmDash: ${existingMedia.length}`);

  // 2. Download & upload all attachments into EmDash Media Library (R2)
  const tempDir = mkdtempSync(join(tmpdir(), "tuo-wp-media-"));
  const wpIdToMedia = new Map();
  let uploadedCount = 0;
  let reusedCount = 0;
  let failedMediaCount = 0;

  try {
    const attList = [...attachments.values()];
    const queue = [...attList];

    const workers = Array.from({ length: concurrency }, async () => {
      while (queue.length > 0) {
        const att = queue.shift();
        if (!att) break;
        const filename = sanitizeFilename(att.url, att.wpId);
        try {
          const fetchUrl = encodeURI(decodeURI(att.url));
          const res = await fetch(fetchUrl);
          if (!res.ok) {
            throw new Error(`HTTP ${res.status} for ${fetchUrl}`);
          }
          const buf = Buffer.from(await res.arrayBuffer());
          const sha1 = `sha1:${createHash("sha1").update(buf).digest("hex")}`;

          const existing = mediaByHash.get(sha1) ?? mediaByFilename.get(filename);
          if (existing) {
            wpIdToMedia.set(att.wpId, { ...existing, alt: att.alt || existing.alt || att.title });
            reusedCount += 1;
            continue;
          }

          const localDir = join(tempDir, att.wpId);
          mkdirSync(localDir, { recursive: true });
          const localFile = join(localDir, filename);
          writeFileSync(localFile, buf);

          const uploadArgs = ["media", "upload", localFile, "--url", baseUrl, "--json"];
          if (att.alt) uploadArgs.push("--alt", att.alt);

          const uploadRes = await runEmDashCli(uploadArgs);
          const uploaded = JSON.parse(uploadRes.stdout);
          const mediaObj = uploaded.item ?? uploaded;
          mediaByHash.set(sha1, mediaObj);
          mediaByFilename.set(filename, mediaObj);
          wpIdToMedia.set(att.wpId, { ...mediaObj, alt: att.alt || mediaObj.alt || att.title });
          uploadedCount += 1;
        } catch (err) {
          failedMediaCount += 1;
          console.error(`[media] Failed wpId=${att.wpId} (${att.url}): ${err.message}`);
        }
      }
    });

    await Promise.all(workers);
    console.log(
      `Media done: ${uploadedCount} uploaded, ${reusedCount} reused, ${failedMediaCount} failed.`,
    );
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }

  // 3. Load existing posts to avoid duplicates
  const existingPostKeys = new Set();
  for (const loc of ["fi", "en"]) {
    try {
      const res = await runEmDashCli([
        "content",
        "list",
        "posts",
        "--url",
        baseUrl,
        "--locale",
        loc,
        "--limit",
        "500",
        "--json",
      ]);
      const items = JSON.parse(res.stdout).items ?? [];
      for (const item of items) {
        existingPostKeys.add(`${item.locale || loc}:${item.slug}`);
      }
    } catch {
      // ignore if --limit / --locale unsupported on fallback
    }
  }
  if (existingPostKeys.size === 0) {
    const res = await runEmDashCli(["content", "list", "posts", "--url", baseUrl, "--json"]);
    for (const item of JSON.parse(res.stdout).items ?? []) {
      existingPostKeys.add(`${item.locale || "fi"}:${item.slug}`);
    }
  }
  console.log(`Existing posts in EmDash: ${existingPostKeys.size}`);

  // 4. Create & publish all WordPress posts
  let createdPosts = 0;
  let skippedPosts = 0;
  let failedPosts = 0;

  // Sort oldest -> newest so creation order is chronological
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(a.publishedDate).valueOf() - new Date(b.publishedDate).valueOf(),
  );

  for (const post of sortedPosts) {
    const locale = detectLocale(post);
    const key = `${locale}:${post.slug}`;
    if (existingPostKeys.has(key)) {
      skippedPosts += 1;
      continue;
    }

    const blocks = htmlToPortableText(post.contentHtml, post.title);
    const excerpt = post.excerpt || portableTextToExcerpt(blocks);
    const media = post.thumbnailId ? wpIdToMedia.get(post.thumbnailId) : null;

    const payload = {
      title: post.title,
      excerpt,
      published_date: post.publishedDate,
      content: blocks,
      ...(media?.id
        ? {
            featured_image: {
              id: media.id,
              provider: "local",
              alt: media.alt || post.title,
            },
            featured_image_alt: media.alt || post.title,
          }
        : {}),
    };

    try {
      await runEmDashCli(
        [
          "content",
          "create",
          "posts",
          "--url",
          baseUrl,
          "--slug",
          post.slug,
          "--locale",
          locale,
          "--stdin",
          "--json",
        ],
        JSON.stringify(payload),
      );
      existingPostKeys.add(key);
      createdPosts += 1;
      if (createdPosts % 15 === 0 || createdPosts === sortedPosts.length) {
        console.log(`Imported ${createdPosts}/${sortedPosts.length} posts...`);
      }
    } catch (err) {
      failedPosts += 1;
      console.error(`[post] Failed slug="${post.slug}" (${locale}): ${err.message}`);
    }
  }

  console.log(
    `Posts done: ${createdPosts} created, ${skippedPosts} skipped (already existed), ${failedPosts} failed.`,
  );

  if (failedMediaCount > 0 || failedPosts > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
