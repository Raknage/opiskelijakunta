import { env as workerEnv } from "cloudflare:workers";

import { BLOCK_TYPES, type BlockFieldDefinition } from "./block-types";

const SYNC_OPTION_NAME = "tuo:block_types_hash";

let syncedManifestHash: string | null = null;
let inFlightSync: Promise<void> | null = null;

function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (!value || typeof value !== "object") return value;

  const result: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(value).toSorted(([left], [right]) =>
    left.localeCompare(right),
  )) {
    if (entry !== undefined) {
      result[key] = canonicalize(entry);
    }
  }
  return result;
}

async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function contractFields(fields: readonly BlockFieldDefinition[]): unknown[] {
  return fields.map((field) => ({
    slug: field.slug,
    type: field.type,
    required: field.required ?? false,
    ...(field.defaultValue !== undefined ? { defaultValue: field.defaultValue } : {}),
    ...(field.validation !== undefined ? { validation: field.validation } : {}),
    ...(field.options !== undefined ? { options: field.options } : {}),
  }));
}

async function fingerprintBlockFields(fields: readonly BlockFieldDefinition[]): Promise<string> {
  const canonical = JSON.stringify(canonicalize(contractFields(fields)));
  return `block-type:v1:sha256:${await sha256Hex(canonical)}`;
}

async function computeManifestHash(): Promise<string> {
  return sha256Hex(JSON.stringify(canonicalize(BLOCK_TYPES)));
}

interface ExistingBlockRow {
  id: string;
  slug: string;
  label: string;
  description: string | null;
  icon: string | null;
  category: string | null;
  current_version: number;
  fields: string | null;
  fingerprint: string | null;
}

async function syncBlockTypesToD1(db: D1Database, manifestHash: string): Promise<void> {
  const stored = await db
    .prepare("SELECT value FROM options WHERE name = ?")
    .bind(SYNC_OPTION_NAME)
    .first<{ value: string }>();

  if (stored?.value === manifestHash) {
    syncedManifestHash = manifestHash;
    return;
  }

  const existingResult = await db
    .prepare(
      `SELECT
        bt.id,
        bt.slug,
        bt.label,
        bt.description,
        bt.icon,
        bt.category,
        bt.current_version,
        btv.fields,
        btv.fingerprint
      FROM _emdash_block_types bt
      LEFT JOIN _emdash_block_type_versions btv
        ON btv.block_type_id = bt.id AND btv.version = bt.current_version`,
    )
    .all<ExistingBlockRow>();

  const existingBySlug = new Map(existingResult.results.map((row) => [row.slug, row]));
  const statements: D1PreparedStatement[] = [];

  for (const def of BLOCK_TYPES) {
    const fieldsJson = JSON.stringify(def.fields);
    const fingerprint = await fingerprintBlockFields(def.fields);
    const existing = existingBySlug.get(def.slug);

    if (!existing) {
      const blockTypeId = crypto.randomUUID();
      const versionId = crypto.randomUUID();
      statements.push(
        db
          .prepare(
            `INSERT INTO _emdash_block_types
              (id, slug, label, description, icon, category, current_version, source)
            VALUES (?, ?, ?, ?, ?, ?, 1, 'code')`,
          )
          .bind(blockTypeId, def.slug, def.label, def.description, def.icon, def.category),
        db
          .prepare(
            `INSERT INTO _emdash_block_type_versions
              (id, block_type_id, version, fields, fingerprint)
            VALUES (?, ?, 1, ?, ?)`,
          )
          .bind(versionId, blockTypeId, fieldsJson, fingerprint),
      );
      continue;
    }

    const metaChanged =
      existing.label !== def.label ||
      existing.description !== def.description ||
      existing.icon !== def.icon ||
      existing.category !== def.category;
    const fieldsChanged = existing.fields !== fieldsJson || existing.fingerprint !== fingerprint;

    if (metaChanged || fieldsChanged) {
      statements.push(
        db
          .prepare(
            `UPDATE _emdash_block_types
            SET label = ?, description = ?, icon = ?, category = ?, updated_at = datetime('now')
            WHERE id = ?`,
          )
          .bind(def.label, def.description, def.icon, def.category, existing.id),
      );
    }

    if (fieldsChanged) {
      if (existing.fields === null) {
        statements.push(
          db
            .prepare(
              `INSERT INTO _emdash_block_type_versions
                (id, block_type_id, version, fields, fingerprint)
              VALUES (?, ?, ?, ?, ?)`,
            )
            .bind(
              crypto.randomUUID(),
              existing.id,
              existing.current_version,
              fieldsJson,
              fingerprint,
            ),
        );
      } else {
        statements.push(
          db
            .prepare(
              `UPDATE _emdash_block_type_versions
              SET fields = ?, fingerprint = ?, updated_at = datetime('now')
              WHERE block_type_id = ? AND version = ?`,
            )
            .bind(fieldsJson, fingerprint, existing.id, existing.current_version),
        );
      }
    }
  }

  statements.push(
    db
      .prepare(
        `INSERT INTO options (name, value)
        VALUES (?, ?)
        ON CONFLICT(name) DO UPDATE SET value = excluded.value`,
      )
      .bind(SYNC_OPTION_NAME, manifestHash),
  );

  await db.batch(statements);
  syncedManifestHash = manifestHash;
}

/**
 * Ensures declarative EmDash block type definitions in `BLOCK_TYPES` are synced to D1.
 * Fast-paths in memory after the first check on each Worker isolate (0 D1 queries per request).
 */
export async function ensureBlockTypesSynced(): Promise<void> {
  const db = workerEnv.DB;
  if (!db) return;

  const manifestHash = await computeManifestHash();
  if (syncedManifestHash === manifestHash) return;

  if (!inFlightSync) {
    inFlightSync = syncBlockTypesToD1(db, manifestHash)
      .catch((error) => {
        console.warn("[TUO EmDash] Failed to auto-sync block types:", error);
      })
      .finally(() => {
        inFlightSync = null;
      });
  }

  await inFlightSync;
}
