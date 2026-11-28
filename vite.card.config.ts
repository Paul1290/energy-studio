import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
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
