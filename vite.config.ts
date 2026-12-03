// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { MODULES } from "./src/data/modules";

const staticPagePaths = [
  "/",
  "/explore",
  "/explore/dictionary",
  "/explore/simulator",
  "/explore/comparisons",
  "/explore/timeline",
  "/explore/thinkers",
  "/explore/power-structure",
  "/learn",
  "/profile",
  "/progress",
  ...MODULES.flatMap((module) => [
    `/learn/${module.id}`,
    ...module.lessons.map((lesson) => `/learn/${module.id}/${lesson.id}`),
  ]),
];

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    pages: staticPagePaths.map((path) => ({ path })),
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
});
