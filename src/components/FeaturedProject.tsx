import Link from "next/link";
import type { Project } from "@/content/projects";
import { getService } from "@/content/services";
import { Photo } from "./Photo";

/** One project, shown large under a service grid (the services hub). */
export function FeaturedProject({
  project,
  heading = "Featured project",
}: {
  project: Project;
  heading?: string;
}) {
  const cover = project.photos.find((p) => p.label === "After") ?? project.photos[0];
  return (
    <section className="py-4" aria-labelledby="featured-heading">
      <h2 id="featured-heading" className="text-2xl font-bold text-brand-900 md:text-3xl">
        {heading}
      </h2>
      <Link
        href={`/projects/${project.slug}`}
        className="group mt-6 grid overflow-hidden rounded-3xl border border-brand-100 bg-white transition hover:border-brand-600 hover:shadow-lg md:grid-cols-2"
      >
        <Photo
          src={cover?.src}
          alt={cover?.alt}
          shot={cover?.shot}
          aspect="aspect-[16/10] md:aspect-auto md:min-h-80"
          zoomable={false}
          className="rounded-none"
        />
        <div className="flex flex-col justify-center p-7 max-md:items-center max-md:text-center md:p-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
            {project.town}, SC
            {project.placeholder && (
              <span className="ml-2 rounded-full bg-signal/15 px-2 py-0.5 text-signal-dark">Sample</span>
            )}
          </p>
          <h3 className="mt-3 text-2xl font-bold leading-snug text-brand-900">{project.title}</h3>
          <p className="mt-3 leading-relaxed text-brand-800/90">{project.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.services.map((slug) => (
              <li key={slug} className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs text-brand-800">
                {getService(slug)?.name}
              </li>
            ))}
          </ul>
          <span className="mt-6 text-sm font-semibold text-brand-600 group-hover:text-signal-dark">
            View project →
          </span>
        </div>
      </Link>
    </section>
  );
}