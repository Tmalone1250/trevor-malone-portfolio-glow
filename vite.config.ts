import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { publishFilterPlugin } from "./scripts/publish-filter";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), publishFilterPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
