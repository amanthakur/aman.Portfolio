import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    assetsInlineLimit: 0,
    /* Two pages: the portfolio, and its design system at /design-system/. */
    rollupOptions: { input: { main: "index.html", ds: "design-system/index.html" } }
  }
});
