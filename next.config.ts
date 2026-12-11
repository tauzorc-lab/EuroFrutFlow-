// Next.js configuration file: settings that apply to the whole project
// (dev server, production build and compiler options).
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Hides the round Next.js "N" button shown in the bottom-left corner during development
  // (it never appears in production). Build/runtime errors are still shown.
  devIndicators: false,
  // Experimental features (may change between Next.js versions)
  experimental: {
    // Lets "next dev" write instructions for coding agents into AGENTS.md
    agentFeedback: true,
  },
  // Cache Components: lets parts of the page be cached and prerendered at build time
  cacheComponents: true,
  // Partial Prefetching: links prefetch only the parts of the next page that can be prepared in advance
  partialPrefetching: true,
  // React Compiler: automatically optimizes components (avoids unnecessary re-renders)
  reactCompiler: true,
  // Turbopack (the Next.js bundler) settings
  turbopack: {
    rules: {
      // Every .css file goes through the Tailwind CSS loader, so Tailwind classes work
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
