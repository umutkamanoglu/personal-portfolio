import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  output: "static",
  outDir: "./out",
  trailingSlash: "always",
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: {
    server: { watch: { ignored: ["**/.taste-skill/**", "**/shots/**"] } },
  },
});
