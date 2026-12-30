import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, getService } from "@/content/services";
import { parentHub } from "@/content/categories";
import { projectsForService, hasRealProjects } from "@/content/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Cta } from "@/components/Cta";
import { PageHero, RouteFallback } from "@/components/PageHero";
import { serviceHero } from "@/lib/heroes";
import { pageTitle, socialTags } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/service/[service]">,
): Promise<Metadata> {
  const { service: slug } = await props.params;
  const service = getService(slug);
  if (!service) return {};
  const list = projectsForService(slug);
  return {
    title: `${service.name} Projects in Florence, SC`,
    description: `Recent ${service.name.toLowerCase()} projects by CrawlGuard in Florence, SC and the surrounding area, with photos and what we did.`,
    alternates: { canonical: `/projects/service/${slug}` },
    ...socialTags({
      title: pageTitle(`${service.name} Projects in Florence, SC`),
      description: `Recent ${service.name.toLowerCase()} projects by CrawlGuard in Florence, SC and the surrounding area, with photos and what we did.`,
      path: `/projects/service/${slug}`,
    }),
    ...(hasRealProjects(list) ? {} : { robots: { index: false, follow: true } }),
  };
}

export default function ProjectsByServicePage(
  props: PageProps<"/projects/service/[service]">,
) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <ProjectsByServiceContent params={props.params} />
    </Suspense>
  );
}

async function ProjectsByServiceContent({
  params,
}: {
  params: PageProps<"/projects/service/[service]">["params"];
}) {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const list = projectsForService(slug);
  const parent = parentHub(slug);

  return (
    <>
    <PageHero image={serviceHero(service.slug)}>
      <nav aria-label="Breadcrumb" className="text-sm text-white/80 max-md:hidden">
        <Link href="/projects" className="hover:text-white">Projects</Link> / {service.name}
      </nav>
      <h1 className="text-3xl font-extrabold text-white md:mt-3 md:text-4xl">
        {service.name} Projects
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-white/90">
        Recent {service.name.toLowerCase()} work, with photos and a look at what the job involved.{" "}
        <Link
          href={`/services/${service.slug}`}
          className="font-semibold text-white underline underline-offset-2"
        >
          Learn more about {service.name.toLowerCase()}
        </Link>
        . This service sits under{" "}
        <Link
          href={parent.href}
          className="font-semibold text-white underline underline-offset-2"
        >
          {parent.label}
        </Link>
        .
      </p>
    </PageHero>

    <div className="container-x py-14">
      {list.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <ProjectCard key={p.slug} project={p} heading="h2" />
          ))}
        </div>
      ) : (
        <p className="rounded-xl bg-brand-50 p-6 text-brand-800">
          Projects for this service are coming soon.
        </p>
      )}

      <Cta />
    </div>
    </>
  );
}
