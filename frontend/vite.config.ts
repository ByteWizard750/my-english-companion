import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

const proxy = {
  "/api": { target: "http://127.0.0.1:8000", changeOrigin: false },
};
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
        theme_color: "#123e43",
        background_color: "#f6f6f1",
        display: "standalone",
        start_url: "/",
        icons: [192, 512].map((n) => ({
          src: "/icon-" + n + ".png",
          sizes: n + "x" + n,
          type: "image/png",
        })),
      },
      workbox: {
        navigateFallbackAllowlist: [
          /^\/(?:class|course|notebook|unit|welcome|tutor|journey|lesson|practise|studio|activity|progress|profile)?(?:\?.*)?$/,
        ],
        globPatterns: [
          "studio/*.webp",
          "assets/*.{js,css,woff2,svg}",
          "index.html",
          "registerSW.js",
          "icon-192.png",
          "icon-512.png",
        ],
      },
    }),
  ],
});
