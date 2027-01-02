import { readFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const version = readFileSync("VERSION", "utf8").trim();

function versionFile(): Plugin {
  return {
    name: "version-file",
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "version.json", source: `${JSON.stringify({ version })}\n` });
    }
  };
}

export default defineConfig({
  plugins: [react(), versionFile()],
  define: { __SITE_VERSION__: JSON.stringify(version) },
  publicDir: "static",
  server: {
    port: 4173,
    host: "127.0.0.1"
  },
  build: {
    outDir: "dist",
    emptyOutDir: true
  }
});
