// @ts-check
import { defineConfig, envField } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";
import config from "./src/config.json" with { type: "json" };

const deploy = import.meta.env.PROD
  ? { site: `https://${config.hostname}/` }
  : { site: "http://localhost/" };

// https://astro.build/config
export default defineConfig({
  ...deploy,
  adapter: cloudflare({ imageService: "passthrough" }),
  session: false,
  integrations: [sitemap()],
  env: {
    schema: {
      GITHUB_TOKEN: envField.string({
        context: "server",
        access: "secret",
        optional: true,
      }),
    },
  },
  i18n: { locales: ["en", "tok"], defaultLocale: "en" },
  redirects: {
    "/en/": {
      status: 301,
      destination: "/",
    },
  },
});
