import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://jamirbalcona.dev",
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    ssr: {
      noExternal: ["three"],
    },
  },
});
