// @ts-check

import cloudflare from "@astrojs/cloudflare";
import { cacheCloudflare } from "@astrojs/cloudflare/cache";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { d1, r2 } from "@emdash-cms/cloudflare";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";

// https://astro.build/config
export default defineConfig({
  output: "server",
  site: "https://opiskelijakunta.raknage.workers.dev/",

  cache: {
    provider: cacheCloudflare(),
  },

  i18n: {
    locales: ["fi", "en"],
    defaultLocale: "fi",
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes("/lounge"),
      i18n: {
        defaultLocale: "fi",
        locales: {
          fi: "fi-FI",
          en: "en-GB",
        },
      },
    }),
    react(),
    emdash({
      database: d1({ binding: "DB" }),
      storage: r2({ binding: "MEDIA" }),
      admin: {
        siteName: "TUO CMS",
        footerLabel: "Opiskelijakunta TUO",
      },
      updateCheck: false,
    }),
  ],

  fonts: [
    {
      provider: fontProviders.local(),
      name: "BobbyJonesSoftRegular",
      cssVariable: "--font-bobby-jones",
      fallbacks: ["Lato", "Helvetica", "Arial", "Lucida", "sans-serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/BobbyJonesSoftRegular.woff2"],
            weight: "normal",
            style: "normal",
            display: "swap",
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "WCManoNegraBoldBta",
      cssVariable: "--font-mano-negra",
      fallbacks: ["Lato", "Helvetica", "Arial", "Lucida", "sans-serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/WCManoNegraBoldBta.woff"],
            weight: "normal",
            style: "normal",
            display: "swap",
          },
        ],
      },
    },
    {
      provider: fontProviders.fontsource(),
      name: "Lato",
      fallbacks: ["Helvetica", "Arial", "Lucida", "sans-serif"],
      cssVariable: "--font-lato",
      weights: [400, 700, 900],
      styles: ["normal"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Open Sans",
      cssVariable: "--font-open-sans",
      fallbacks: ["Arial", "sans-serif"],
      weights: [400, 600, 700],
      styles: ["normal"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Montserrat",
      cssVariable: "--font-montserrat",
      fallbacks: ["Open Sans", "Arial", "sans-serif"],
      weights: ["100 900"],
      styles: ["normal"],
    },
  ],

  image: {
    domains: ["opiskelijakunta.net"],
    layout: "constrained",
    breakpoints: [320, 480, 640, 768, 1024, 1280, 1600, 1920],
    responsiveStyles: false,
  },

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: cloudflare({ imageService: "compile" }),
});
