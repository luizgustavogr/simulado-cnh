/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { type Plugin, defineConfig } from "vite";

// The site has no server of its own to send headers, so the policy goes in the page.
// Everything comes from this site (data: is for the signs, embedded in placas.json).
// If HTML were ever injected, the browser would refuse to run it or send data elsewhere.
const CSP = [
  "default-src 'self'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

/** Build only: in development, Vite needs inline scripts and styles. */
const csp: Plugin = {
  name: "csp",
  apply: "build",
  transformIndexHtml: () => [
    {
      tag: "meta",
      attrs: { "http-equiv": "Content-Security-Policy", content: CSP },
      injectTo: "head-prepend",
    },
  ],
};

export default defineConfig({
  // Relative URLs: works at the root of a domain or in a subfolder (GitHub Pages).
  base: "./",
  plugins: [react(), csp],
  // Fonts as files, not data: URLs, which the policy above would block.
  build: { assetsInlineLimit: 0 },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
