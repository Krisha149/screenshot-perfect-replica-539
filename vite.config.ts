// // @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// // or the app will break with duplicate plugins:
// //   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
// //     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
// //     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// // Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// // the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// // hosting already compresses at the edge.
// // You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";

// export default defineConfig({
//   // tanstackStart: {
//   //   // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
//   //   // nitro/vite builds from this
//   //   server: { entry: "server" },
//   // },
//   base: "/screenshot-perfect-replica-539/",
//   plugins: [react()],
// });


import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isGitHubActions = process.env['GITHUB_ACTIONS'] === "true";

export default defineConfig({
  // Keep Lovable's normal Nitro setup, but disable it for GitHub Pages.
  ...(isGitHubActions ? { nitro: false } : {}),

  // Generate static pages for GitHub Pages.
  tanstackStart: isGitHubActions
    ? {
        prerender: {
          enabled: true,
          crawlLinks: false,
        },
        pages: [
          { path: "/" },
          { path: "/about" },
          { path: "/applications" },
          { path: "/benefits" },
          { path: "/calculator" },
          { path: "/contact" },
          { path: "/knowledge" },
          { path: "/products" },
          { path: "/resources" },
          { path: "/technical-specifications" },
        ],
      }
    : {},

  // GitHub Pages hosts this project under its repository name.
  vite: {
    base: isGitHubActions
      ? "/screenshot-perfect-replica-539/"
      : "/",
  },
});

