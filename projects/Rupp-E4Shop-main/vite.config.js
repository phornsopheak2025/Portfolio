import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Makes the built demo open by double-clicking index.html (file://),
// where browsers block <script type="module"> and crossorigin assets.
const fileProtocolFriendly = () => ({
  name: "file-protocol-friendly",
  enforce: "post",
  transformIndexHtml(html) {
    return html
      .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/, "")
      .replace(/<link rel="stylesheet" crossorigin /, '<link rel="stylesheet" ')
      .replace("</body>", (m) => m)
      .replace(/<\/head>/, (m) => m)
      .replace(
        "</body>",
        '<script defer src="./assets/app.js"></script></body>'
      );
  },
});

export default defineConfig({
  plugins: [react(), tailwindcss(), fileProtocolFriendly()],
  base: "./",
  build: {
    outDir: "./e4shop-demo",
    emptyOutDir: true,
    rollupOptions: {
      output: { format: "iife", inlineDynamicImports: true, entryFileNames: "assets/app.js" },
    },
  },
});
