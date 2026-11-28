import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // React expects process.env in some library bundles, but browsers do not provide process.
  // Replace it at build time so the Lovelace card can load directly in Home Assistant.
  define: {
    "process.env": JSON.stringify({ NODE_ENV: "production" }),
  },
  build: {
    outDir: "dist-card",
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: "src/lovelace-card.tsx",
      name: "EnergyStudioCard",
      formats: ["es"],
      fileName: () => "energy-studio-card.js",
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});
