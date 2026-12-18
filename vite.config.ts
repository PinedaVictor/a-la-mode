import { defineConfig, type Plugin } from "vite";
import { resolve } from "path";
import react from "@vitejs/plugin-react";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

const root = resolve(__dirname, ".");
const outDir = resolve(__dirname, "dist");

// Fonts used above the fold (header, hero caption, body text). Preloading lets
// the browser fetch them alongside the CSS instead of after it.
const PRELOAD_FONTS = ["Bayer", "SFUI-Regular", "Tommy"];

const preloadFonts = (): Plugin => ({
  name: "preload-fonts",
  apply: "build",
  transformIndexHtml(_html, ctx) {
    if (!ctx.bundle) return;
    return Object.keys(ctx.bundle)
      .filter(
        (file) =>
          file.endsWith(".woff2") &&
          PRELOAD_FONTS.some((name) => file.includes(`/${name}-`))
      )
      .map((file) => ({
        tag: "link",
        attrs: {
          rel: "preload",
          href: `/${file}`,
          as: "font",
          type: "font/woff2",
          crossorigin: ""
        },
        injectTo: "head" as const
      }));
  }
});

export default defineConfig({
  plugins: [tanstackRouter(), react(), preloadFonts()],
  root,
  build: {
    outDir,
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(root, "index.html")
      }
    }
  }
});
