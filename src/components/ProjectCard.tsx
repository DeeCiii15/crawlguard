import Link from "next/link";
import type { Project } from "@/content/projects";
import { getService } from "@/content/services";
import { Photo } from "./Photo";

export function ProjectCard({
  project,
  heading = "h3",
}: {
  project: Project;
  heading?: "h2" | "h3";
}) {
  const Heading = heading;
  const cover = project.photos.find((p) => p.label === "After") ?? project.photos[0];
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white transition hover:-translate-y-0.5 hover:border-brand-600 hover:shadow-lg"
    >
      <Photo
        src={cover?.src}
        alt={cover?.alt}
        shot={cover?.shot}
        aspect="aspect-[16/10]"
        compact
        zoomable={false}
        className="rounded-none"
      />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-600 max-md:justify-center">
          {project.town}, SC
          {project.placeholder && (
            <span className="rounded-full bg-signal/15 px-2 py-0.5 text-signal-dark">Sample</span>
          )}
        </div>
        <Heading className="mt-2 text-lg font-bold leading-snug text-brand-900">{project.title}</Heading>
        <ul className="mt-3 flex flex-wrap gap-1.5 max-md:justify-center">
          {project.services.map((s) => (
            <li key={s} className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs text-brand-800">
              {getService(s)?.name}
            </li>
          ))}
        </ul>
        <span className="mt-4 text-sm font-semibold text-brand-600 group-hover:text-signal-dark">
          View project →
        </span>
      </div>
    </Link>
  );
}
