import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

const srcDir = path.resolve(process.cwd(), "src").replace(/\\/g, "/");

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    globals: true,
  },
  resolve: {
    alias: [
      {
        find: /^@\/(.*)/,
        replacement: `${srcDir}/$1`,
      },
    ],
  },
});
