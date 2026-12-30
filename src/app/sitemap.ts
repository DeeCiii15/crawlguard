import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/content/services";
import { SECONDARY_HUBS } from "@/content/categories";
import { getProjects, projectsForService, hasRealProjects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/service-areas",
    "/schedule-inspection",
    "/llms.txt",
    ...SECONDARY_HUBS.map((hub) => hub.href),
    ...SERVICES.map((s) => `/services/${s.slug}`),
    // Projects: sample (placeholder) content is noindex, so keep it out of the sitemap too.
    ...(hasRealProjects(getProjects()) ? ["/projects"] : []),
    ...SERVICES.filter((s) => hasRealProjects(projectsForService(s.slug))).map(
      (s) => `/projects/service/${s.slug}`,
    ),
    ...getProjects().filter((p) => !p.placeholder).map((p) => `/projects/${p.slug}`),
  ];
  return paths.map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: "monthly",
    priority:
      p === ""
        ? 1
        : p === "/schedule-inspection"
          ? 0.9
          : p.startsWith("/service-category/")
            ? 0.9
            : p.startsWith("/services/") || p === "/service-areas"
              ? 0.8
              : p === "/llms.txt"
                ? 0.3
                : 0.6,
  }));
}
