import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  components: [{ path: "~/components", pathPrefix: false }],
  compatibilityDate: "2025-07-15",
  // Disable Nuxt DevTools
  devtools: { enabled: false },
  // Tailwind CSS setup
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
    server: {
      hmr: {
        // Disable loading/error screen
        overlay: false,
      },
    },
  },
  experimental: {},
  app: {
    head: {
      htmlAttrs: {
        lang: "ar", // Set the default language of the app to Arabic
      },
      title: "Mesk", // Default title for the app
      // Favicon setup (currently commented out)
      meta: [
        {
          property: "og:image",
          content: "https://mesk.tharadtech.com/OG IMAGE.jpg",
        },
        { charset: "utf-8" }, // Character encoding for the app
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1",
        }, // Make the app responsive on different devices
      ],
    },
  },
  // This section is responsible for adding the Alexandria font
  modules: [
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/image",
    "@nuxt/icon",
    "@nuxtjs/i18n",
  ],
  i18n: {
    defaultLocale: "ar",
    locales: [
      { code: "ar", name: "العربية", file: "ar.json" },
      { code: "en", name: "English", file: "en.json" },
    ],
  },
});
