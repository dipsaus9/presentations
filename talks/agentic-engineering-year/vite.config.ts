import { defineConfig } from "vite";

// Serve assets/ at the root, so a slide can use `image: /file.png` in its frontmatter
// and the repository keeps one media folder per talk (talks/README.md).
export default defineConfig({
  publicDir: "assets",
});
