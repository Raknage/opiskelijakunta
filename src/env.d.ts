/// <reference types="astro/client" />
/// <reference types="emdash/locals" />

interface ImportMetaEnv {
  readonly EMDASH_ENCRYPTION_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
