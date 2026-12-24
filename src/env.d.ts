/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly WPGRAPHQL_URL: string;
  readonly BEHOLD_FEED_URL?: string;
  readonly INSTAGRAM_CACHE_TTL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
