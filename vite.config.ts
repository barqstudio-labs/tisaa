import {defineConfig} from "vite-plus";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import {VitePWA} from "vite-plugin-pwa";
import {sudokuChunksPlugin} from "./scripts/sudokuChunksPlugin";

// https://viteplus.dev/config/
const basePath = process.env.PAGES_BASE || "/";

export default defineConfig({
  base: basePath,
  plugins: [
    sudokuChunksPlugin(),
    tailwindcss(),
    react(),
    VitePWA({
      registerType: "autoUpdate",
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webmanifest}"],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-cache",
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
              },
            },
          },
        ],
      },
      manifest: {
        name: "تسعة — سودوكو عربي",
        short_name: "تسعة",
        description: "سودوكو عربي يعمل بدون إنترنت وبدون حساب.",
        lang: "ar",
        dir: "rtl",
        theme_color: "#4a428b",
        background_color: "#f5f1ea",
        display: "standalone",
        orientation: "portrait",
        start_url: basePath,
        scope: basePath,
        icons: [
          {
            src: basePath + "icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: basePath + "icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: basePath + "icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
    }),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    open: true,
    port: 3000,
  },
  preview: {
    port: 3000,
  },
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
  },
  fmt: {
    bracketSpacing: false,
    printWidth: 120,
    semi: true,
    singleQuote: false,
    tabWidth: 2,
    trailingComma: "all",
    sortTailwindcss: {
      stylesheet: "./src/main.css",
      functions: ["clsx"],
    },
    ignorePatterns: [
      "dist/**",
      "artifacts/**",
      "tmp/**",
      "sudokus/**",
      "public/**",
      "playwright-report/**",
      "test-results/**",
      "package-lock.json",
    ],
  },
  lint: {
    plugins: ["typescript", "react", "oxc"],
    env: {
      browser: true,
      es2024: true,
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
    ignorePatterns: [
      "dist/**",
      "node_modules/**",
      "*.min.js",
      "coverage/**",
      "artifacts/**",
      "tmp/**",
      "playwright-report/**",
      "test-results/**",
    ],
    rules: {
      curly: ["warn", "all"],
      "no-unused-vars": "warn",
      "no-unused-expressions": "warn",
      "react/react-in-jsx-scope": "off",
      "react/display-name": "off",
      "react/no-unescaped-entities": "off",
      "react/no-children-prop": "off",
      "react-hooks/exhaustive-deps": "warn",
    },
    overrides: [
      {
        files: ["**/*.worker.ts"],
        env: {
          worker: true,
        },
      },
      {
        files: ["scripts/**/*.{js,ts}", "playwright.config.ts", "vite.config.ts"],
        env: {
          node: true,
        },
      },
    ],
  },
});
