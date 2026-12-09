import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/**
 * GitHub Pages has no SPA rewrites. Shipping a copy of index.html as 404.html
 * lets deep links such as /cv load the app instead of GitHub's error page.
 */
function spaFallback(): Plugin {
  return {
    name: "spa-404-fallback",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const index = bundle["index.html"];
      if (index?.type === "asset") {
        this.emitFile({ type: "asset", fileName: "404.html", source: index.source });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), spaFallback()],
});
