import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

const proxy = { "/api": "http://127.0.0.1:8000" };
export default defineConfig({
  server: { proxy },
  preview: { proxy },
  plugins: [
    react(),
    tailwind(),
    VitePWA({
      includeManifestIcons: false,
      manifest: {
        name: "My English Companion",
        short_name: "Companion",
        theme_color: "#164b3e",
        background_color: "#faf7ee",
        display: "standalone",
        start_url: "/",
        icons: [192, 512].map((n) => ({
          src: "/icon-" + n + ".png",
          sizes: n + "x" + n,
          type: "image/png",
        })),
      },
      workbox: {
        navigateFallbackAllowlist: [/^\/(?:\?.*)?$/],
        globPatterns: [
          "assets/*.{js,css,woff2}",
          "index.html",
          "registerSW.js",
          "icon-192.png",
          "icon-512.png",
        ],
      },
    }),
  ],
});
