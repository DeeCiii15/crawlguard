import type { Metadata } from "next";
import { getProjects, hasRealProjects } from "@/content/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Cta } from "@/components/Cta";
import { PageHero } from "@/components/PageHero";
import { PROJECTS_HERO } from "@/lib/heroes";
import { pageTitle, socialTags } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Crawl Space & Foundation Projects in Florence, SC",
    description:
      "A look at crawl space encapsulation, drainage, and foundation projects by CrawlGuard in Florence, SC and the surrounding area.",
    alternates: { canonical: "/projects" },
    ...socialTags({
      title: pageTitle("Crawl Space & Foundation Projects in Florence, SC"),
      description:
        "A look at crawl space encapsulation, drainage, and foundation projects by CrawlGuard in Florence, SC and the surrounding area.",
      path: "/projects",
    }),
    ...(hasRealProjects(getProjects()) ? {} : { robots: { index: false, follow: true } }),
  };
}

export default function ProjectsHubPage() {
  return (
    <>
      <PageHero image={PROJECTS_HERO}>
        <h1 className="max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">Our projects</h1>
        <p className="mt-5 max-w-2xl text-lg text-white/90">
          A look at work we&apos;re proud of around Florence and the towns we travel to.
        </p>
      </PageHero>

      <div className="container-x py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {getProjects().map((project) => (
            <ProjectCard key={project.slug} project={project} heading="h2" />
          ))}
        </div>
        <Cta />
      </div>
    </>
  );
}