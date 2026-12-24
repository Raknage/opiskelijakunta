/// <reference types="astro/client" />
/// <reference types="emdash/locals" />

interface ImportMetaEnv {
  readonly EMDASH_ENCRYPTION_KEY?: string;
  readonly WPGRAPHQL_URL?: string;
  readonly BEHOLD_FEED_URL?: string;
  readonly INSTAGRAM_CACHE_TTL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
