import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "opiskelijakunta",
    compatibilityDate: "2026-12-22", // Update to the day you deploy
    env: {
      INSTAGRAM_CACHE: { type: "kv" },
    },
  },
});
