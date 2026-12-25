import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "opiskelijakunta",
    compatibilityDate: "2026-12-22", // Update to the day you deploy
    compatibilityFlags: ["nodejs_compat"],
    cache: { enabled: true },
    env: {
      INSTAGRAM_CACHE: { type: "kv" },
      DB: { type: "d1", name: "opiskelijakunta-db", jurisdiction: "eu" },
      MEDIA: { type: "r2", name: "opiskelijakunta-media", jurisdiction: "eu" },
      EMDASH_ENCRYPTION_KEY: { type: "secret" },
      BEHOLD_FEED_URL: { type: "secret" },
      INSTAGRAM_CACHE_TTL: { type: "text", value: "21600" },
    },
  },
});
