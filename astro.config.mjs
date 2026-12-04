// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // The public address of the finished site. Astro needs it to build
  // absolute URLs (canonical tags, sitemaps, Open Graph).
  //
  // The repository is named hoorijahanbekam.github.io, which makes it
  // a GitHub user site: it is served from the root of that domain, so
  // no `base` option is needed. If the site ever moves into a normal
  // repository, add: base: "/repo-name"
  site: "https://hoorijahanbekam.github.io",

  vite: {
    plugins: [tailwindcss()],
  },
});