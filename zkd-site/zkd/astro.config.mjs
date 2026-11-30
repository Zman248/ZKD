// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Change `site` to your real domain once you have it.
export default defineConfig({
  site: "https://zkd.studio",
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
});
