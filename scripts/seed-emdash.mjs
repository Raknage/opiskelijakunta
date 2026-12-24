#!/usr/bin/env node
/**
 * Generates and validates `.emdash/seed.json` (FI + EN pages, people, partners, blog posts),
 * and applies it directly to a local SQLite / Wrangler D1 database file when present.
 *
 * Usage:
 *   pnpm seed:emdash                 # Generate & validate .emdash/seed.json (+ apply if local DB exists)
 *   pnpm seed:emdash -- --update     # Also overwrite existing entries in local DB
 *   pnpm seed:emdash -- --db ./data.db
 *   pnpm seed:emdash -- --validate-only
 */

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { validateSeed } from "emdash/seed";

import { buildEnglishPages } from "./seed-data/pages-en.mjs";
import { buildFinnishPages } from "./seed-data/pages-fi.mjs";
import {
  buildBlogPostEntries,
  buildPartnerEntries,
  buildPeopleEntries,
} from "./seed-data/people-partners-posts.mjs";
import { resetKeySeq } from "./seed-data/pt-helpers.mjs";
import { blockTypes, collections } from "./seed-data/schema.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(__dirname, "..");
const seedOutputPath = resolve(projectRoot, ".emdash", "seed.json");

function buildSeedFile() {
  resetKeySeq();
  return {
    version: "1",
    defaultLocale: "fi",
    meta: {
      name: "Opiskelijakunta TUO",
      description:
        "Bilingual (FI/EN) EmDash CMS seed for Turku UAS Student Union (TUO) with modular page layout blocks.",
      author: "Opiskelijakunta TUO",
    },
    settings: {
      title: "Turun ammattikorkeakoulun opiskelijakunta | TUO",
      tagline: "Luomassa parempaa opiskelijaelämää",
    },
    blockTypes,
    collections,
    content: {
      pages: [...buildFinnishPages(), ...buildEnglishPages()],
      people: buildPeopleEntries(),
      partners: buildPartnerEntries(),
      posts: buildBlogPostEntries(),
    },
  };
}

function findLocalD1SqliteFile(root) {
  const candidates = [
    join(root, ".wrangler", "state", "v3", "d1", "miniflare-D1DatabaseObject"),
    join(root, ".cloudflare", "state", "v3", "d1", "miniflare-D1DatabaseObject"),
  ];

  for (const dir of candidates) {
    if (!existsSync(dir)) continue;
    const files = readdirSync(dir)
      .filter((f) => f.endsWith(".sqlite"))
      .map((f) => ({ path: join(dir, f), mtime: statSync(join(dir, f)).mtimeMs }))
      .sort((a, b) => b.mtime - a.mtime);
    if (files[0]) return files[0].path;
  }
  return null;
}

function applyWithEmDashCli(dbPath, onConflict) {
  const result = spawnSync(
    "pnpm",
    [
      "exec",
      "emdash",
      "seed",
      "--database",
      dbPath,
      "--skip-media",
      "--on-conflict",
      onConflict,
      seedOutputPath,
    ],
    {
      cwd: projectRoot,
      stdio: "inherit",
    },
  );
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function main() {
  const args = process.argv.slice(2);
  const validateOnly = args.includes("--validate-only");
  const updateMode = args.includes("--update");
  const dbFlagIdx = args.indexOf("--db");
  const explicitDbPath = dbFlagIdx >= 0 ? args[dbFlagIdx + 1] : null;

  const seed = buildSeedFile();
  const validation = validateSeed(seed, { validateContent: true });

  if (validation.warnings.length > 0) {
    console.warn("Seed validation warnings:");
    for (const warning of validation.warnings) {
      console.warn(`  - ${warning}`);
    }
  }

  if (!validation.valid) {
    console.error("Seed validation failed:");
    for (const error of validation.errors) {
      console.error(`  - ${error}`);
    }
    process.exit(1);
  }

  console.log(
    `Validated seed: ${seed.blockTypes.length} block types, ${seed.collections.length} collections, ` +
      `${seed.content.pages.length} pages, ${seed.content.people.length} people, ` +
      `${seed.content.partners.length} partners, ${seed.content.posts.length} blog posts.`,
  );

  if (!validateOnly) {
    mkdirSync(dirname(seedOutputPath), { recursive: true });
    writeFileSync(seedOutputPath, `${JSON.stringify(seed, null, 2)}\n`, "utf8");
    console.log(`Wrote ${seedOutputPath}`);
  }

  const targetDb = explicitDbPath
    ? resolve(projectRoot, explicitDbPath)
    : findLocalD1SqliteFile(projectRoot);

  if (targetDb && !validateOnly) {
    const onConflict = updateMode ? "update" : "skip";
    console.log(`Applying seed to local database (${targetDb}) with onConflict="${onConflict}"...`);
    applyWithEmDashCli(targetDb, onConflict);
  } else if (!validateOnly) {
    console.log(
      "No local D1 database found yet — content will be auto-seeded automatically on the first `pnpm dev` request.",
    );
  }
}

main();
