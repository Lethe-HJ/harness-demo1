/// <reference types="vitest" />
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// Vite 8：统一使用 Rolldown 打包、Oxc 做 JS 转换与压缩；@vitejs/plugin-react v6 用 Oxc 处理 React Refresh。
// https://vite.dev/guide/migration.html#rolldown
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
  },
  build: {
    minify: "oxc",
    cssMinify: "lightningcss",
  },
});
