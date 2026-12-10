import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    rollupOptions: {
      output: {
        // Keep the React runtime in a stable chunk so it caches across deploys.
        // antd is intentionally left to Rollup's natural code-splitting: grouping
        // it manually would drag admin-only components (Table, Form) into the
        // chunk the public landing page preloads.
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("@supabase")) return "supabase";
          if (id.includes("/react-dom/") || id.includes("/react-router") || id.includes("/react/") || id.includes("/scheduler/"))
            return "react";
          return undefined;
        },
      },
    },
  },
});
