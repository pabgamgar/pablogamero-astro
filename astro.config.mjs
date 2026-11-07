import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import robotsTxt from "astro-robots-txt";

// https://astro.build/config
export default defineConfig({
  build: {
    inlineStylesheets: "always",
  },
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !page.endsWith("/brand"),
    }),
    robotsTxt({
      // Google also accepts RSS feeds as sitemaps.
      sitemap: [
        "https://pablogamero.com/sitemap-index.xml",
        "https://pablogamero.com/rss.xml",
        "https://pablogamero.com/es/rss.xml",
      ],
    }),
  ],
  trailingSlash: "never",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  site: "https://pablogamero.com",
});
