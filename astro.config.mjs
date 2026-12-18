// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import config from "./src/config.json" with { type: "json" };

const deploy = import.meta.env.PROD
  ? { site: `https://${config.hostname}/` }
  : { site: "http://localhost/" };

// https://astro.build/config
export default defineConfig({
  ...deploy,
  integrations: [sitemap()],
  i18n: { locales: ["en", "tok"], defaultLocale: "en" },
  redirects: {
    "/en/": {
      status: 301,
      destination: "/",
    },
  },
});
