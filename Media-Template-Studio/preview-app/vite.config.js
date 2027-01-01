import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  root: ".",
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "../public/previews/react",
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 25000000,
    lib: {
      entry: "main.tsx",
      name: "MediaTemplatePreview",
      formats: ["iife"],
      fileName: () => "preview-app.js"
    },
    rollupOptions: { output: { inlineDynamicImports: true } }
  }
});
