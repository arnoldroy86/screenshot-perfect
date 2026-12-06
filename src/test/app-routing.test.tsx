import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { projects } from "@/lib/portfolio-data";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = () => createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  const paths = ["/", "/projects", "/contact", ...projects.map((p) => `/projects/${p.slug}`)];

  it.each(paths)("matches a page for %s instead of falling back to not found", (path) => {
    const matches = router().matchRoutes(path);
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("gives every project a cover image and unique slug", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    expect(projects.every((p) => p.cover.startsWith("/images/projects/"))).toBe(true);
  });
});
