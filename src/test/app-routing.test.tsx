import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each([
    ["/explore", "/explore/"],
    ["/explore/dictionary", "/explore/dictionary"],
    ["/explore/simulator", "/explore/simulator"],
    ["/explore/comparisons", "/explore/comparisons"],
    ["/explore/timeline", "/explore/timeline"],
    ["/explore/thinkers", "/explore/thinkers"],
    ["/explore/power-structure", "/explore/power-structure"],
    ["/learn", "/learn/"],
    ["/learn/understanding-politics", "/learn/$moduleId_"],
    [
      "/learn/understanding-politics/what-is-politics",
      "/learn/$moduleId_/$lessonId",
    ],
  ] as const)("matches %s to its own page", (path, routeId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(routeId);
  });
});
