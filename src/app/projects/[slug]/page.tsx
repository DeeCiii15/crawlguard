import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/content/projects";
import { getService } from "@/content/services";
import { getMarket } from "@/content/markets";
import { Photo } from "@/components/Photo";
import { Cta } from "@/components/Cta";
import { PageHero, RouteFallback } from "@/components/PageHero";
import { serviceHero } from "@/lib/heroes";
import { pageTitle, socialTags } from "@/lib/seo";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title}, SC`,
    description: project.placeholder
      ? "Sample project page."
      : project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    ...socialTags({
      title: pageTitle(`${project.title}, SC`),
      description: project.placeholder ? "Sample project page." : project.summary,
      path: `/projects/${project.slug}`,
    }),
    // Sample projects must never be indexed.
    ...(project.placeholder ? { robots: { index: false, follow: false } } : {}),
  };
}

export default function ProjectPage(props: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <ProjectContent params={props.params} />
    </Suspense>
  );
}

async function ProjectContent({
  params,
}: {
  params: PageProps<"/projects/[slug]">["params"];
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const primary = getService(project.services[0]);
  const services = project.services
    .map((s) => getService(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const market = getMarket(project.market);

  return (
    <>
      {project.placeholder && (
        <div role="note" className="bg-signal px-4 py-2 text-center text-sm font-semibold text-white">
          SAMPLE PROJECT: placeholder content, not a real job. Replace the folder in public/projects.
        </div>
      )}

      <PageHero image={serviceHero(project.services[0])}>
        <div>
          <nav aria-label="Breadcrumb" className="text-sm text-brand-100/80 max-md:hidden">
            <Link href="/projects" className="hover:text-white">Projects</Link>
            {primary && (
              <>
                {" / "}
                <Link href={`/projects/service/${primary.slug}`} className="hover:text-white">
                  {primary.name}
                </Link>
              </>
            )}
          </nav>
          <header className="grid gap-6 md:mt-6 md:grid-cols-3 md:items-end">
            <div className="md:col-span-2">
              <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">{project.title}</h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-100">{project.summary}</p>
            </div>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-semibold uppercase tracking-wider text-signal">Location</dt>
                <dd className="mt-1 text-brand-100">
                  {project.town}, SC
                  {market && (
                    <>
                      {" · "}
                      <Link href="/service-areas" className="underline underline-offset-2">
                        {market.name}
                      </Link>
                    </>
                  )}
                </dd>
              </div>
              {services.length > 0 && (
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-signal">Services</dt>
                  <dd className="mt-1 text-brand-100">
                    {services.map((s, i) => (
                      <span key={s.slug}>
                        {i > 0 && ", "}
                        <Link href={`/services/${s.slug}`} className="underline underline-offset-2">
                          {s.name}
                        </Link>
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </header>
        </div>
      </PageHero>

      <div className="container-x">
        <section aria-labelledby="gallery" className="py-12">
          <h2 id="gallery" className="sr-only">
            Project photos
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {project.photos.map((ph, i) => (
              <figure key={`${ph.caption}-${i}`} className={i === 0 ? "md:col-span-3" : ""}>
                <Photo
                  src={ph.src}
                  alt={ph.alt}
                  shot={ph.shot}
                  label={ph.label}
                  aspect={i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}
                />
                <figcaption className="mt-2 text-sm text-brand-800/80">{ph.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <Cta
          title="Have a similar problem?"
          body="Tell us what you're seeing. We'll inspect, explain what we find, and recommend only what your home needs."
        />
      </div>
    </>
  );
}
