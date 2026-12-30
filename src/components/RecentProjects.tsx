import Link from "next/link";
import type { Project } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";

/**
 * Internal-linking block: "Recent projects we're proud of" on service pages, market pages,
 * and the homepage. Links straight to project pages and to the matching project list.
 */
export function RecentProjects({
  title,
  projects,
  seeAllHref,
  seeAllLabel = "See all projects",
  limit = 3,
  className = "",
}: {
  title: string;
  projects: Project[];
  seeAllHref: string;
  seeAllLabel?: string;
  limit?: number;
  className?: string;
}) {
  if (projects.length === 0) return null;
  return (
    <section className={className} aria-label={title}>
      <div className="flex flex-wrap items-end justify-between gap-3 max-md:flex-col max-md:items-center max-md:text-center">
        <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">{title}</h2>
        <Link
          href={seeAllHref}
          className="text-sm font-semibold text-brand-600 hover:text-signal-dark"
        >
          {seeAllLabel} →
        </Link>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, limit).map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
