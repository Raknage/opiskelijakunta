import { defineMiddleware } from "astro:middleware";

import { ensureBlockTypesSynced } from "@/lib/emdash/block-sync";

export const onRequest = defineMiddleware(async (_context, next) => {
  await ensureBlockTypesSynced();
  return next();
});
