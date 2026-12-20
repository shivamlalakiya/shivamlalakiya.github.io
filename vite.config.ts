import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { paperPages } from "./scripts/paperPages.ts";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), paperPages()],
});
