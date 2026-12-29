import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icons/*.png", "portraits/*.webp"],
      manifest: {
        name: "Aunty Bee Memorial",
        short_name: "Aunty Bee",
        description: "A life well lived, a legacy that will forever remain.",
        theme_color: "#1B2A4A",
        background_color: "#F7F3EA",
        display: "standalone",
        start_url: "/",
        icons: [
          { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,webp,png,pdf}"],
        runtimeCaching: [
          {
            urlPattern: /\/api\/(services|tributes|biography|announcers)/,
            handler: "StaleWhileRevalidate",
            options: { cacheName: "api-content" },
          },
          {
            urlPattern: /\/portraits\//,
            handler: "CacheFirst",
            options: {
              cacheName: "portraits",
              expiration: { maxEntries: 20 },
            },
          },
        ],
      },
    }),
  ],
});
