import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { releaseAsset } from "./tools/theme-release";

export default defineConfig({
  root: "gallery",
  plugins: [react()],
  publicDir: false,
  envDir: false,
  define: { __THEME_ENGINE__: JSON.stringify(releaseAsset("theme.wasm").toString("base64")) },
  build: {
    outDir: "../dist-gallery",
    emptyOutDir: true
  }
});
