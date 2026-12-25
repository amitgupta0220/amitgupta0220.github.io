import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves files only, so each page address needs its own index.html.
const PAGES = ["play", "myworks"];

const pageFiles = (): Plugin => {
  let out = "dist";
  return {
    name: "page-files",
    apply: "build",
    configResolved: (config) => {
      out = resolve(config.root, config.build.outDir);
    },
    closeBundle: () => {
      for (const page of PAGES) {
        mkdirSync(resolve(out, page), { recursive: true });
        copyFileSync(resolve(out, "index.html"), resolve(out, page, "index.html"));
      }
    },
  };
};

export default defineConfig({
  plugins: [react(), pageFiles()],
  build: {
    rollupOptions: { output: { manualChunks: { vendor: ["react", "react-dom", "react-router-dom"] } } },
    minify: "terser",
    terserOptions: { compress: { drop_console: true, drop_debugger: true } },
  },
});
