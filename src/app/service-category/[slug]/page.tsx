import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE } from "@/lib/site";
import { SECONDARY_HUBS, hubBySlug, servicesIn, PRIMARY_HUB } from "@/content/categories";
import { ServiceCard } from "@/components/ServiceCard";
import { Cta } from "@/components/Cta";
import { PageHero, RouteFallback } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CATEGORY_HEROES } from "@/lib/heroes";
import { pageTitle, socialTags } from "@/lib/seo";

export function generateStaticParams() {
  return SECONDARY_HUBS.map((hub) => ({ slug: hub.page!.slug }));
}

export async function generateMetadata(
  props: PageProps<"/service-category/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const hub = hubBySlug(slug);
  if (!hub?.page) return {};
  return {
    title: hub.page.metaTitle,
    description: hub.page.metaDescription,
    alternates: { canonical: hub.href },
    ...socialTags({
      title: pageTitle(hub.page.metaTitle),
      description: hub.page.metaDescription,
      path: hub.href,
      image: {
        url: CATEGORY_HEROES[hub.page.slug] ?? "/heroes/drainage.jpg",
        alt: hub.page.h1,
      },
    }),
  };
}

export default function ServiceCategoryPage(
  props: PageProps<"/service-category/[slug]">,
) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <ServiceCategoryContent params={props.params} />
    </Suspense>
  );
}

async function ServiceCategoryContent({
  params,
}: {
  params: PageProps<"/service-category/[slug]">["params"];
}) {
  const { slug } = await params;
  const hub = hubBySlug(slug);
  if (!hub?.page) notFound();
  const services = servicesIn(hub);

  return (
    <>
      <PageHero image={CATEGORY_HEROES[hub.page.slug] ?? "/heroes/drainage.jpg"}>
        <div>
          <nav aria-label="Breadcrumb" className="text-sm text-brand-100/80 max-md:hidden">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            {" / "}
            <Link href={PRIMARY_HUB.href} className="hover:text-white">
              {PRIMARY_HUB.label}
            </Link>
            {" / "}
            {hub.label}
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal md:mt-4">
            {hub.gbpName}
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
            {hub.page.h1}
          </h1>
          <div className="mt-8 flex flex-wrap gap-3 max-md:flex-nowrap max-md:items-stretch">
            <Link
              href="/schedule-inspection"
              className="inline-flex items-center justify-center rounded-lg bg-signal px-6 py-3.5 text-center font-semibold text-white transition hover:bg-signal-dark max-md:flex-1 max-md:whitespace-nowrap max-md:px-2 max-md:text-xs"
            >
              Schedule an Inspection
            </Link>
            <a
              href={`tel:${SITE.phone.tel}`}
              className="inline-flex items-center justify-center rounded-lg border border-white/30 px-6 py-3.5 text-center font-semibold text-white transition hover:bg-white/10 max-md:flex-1 max-md:whitespace-nowrap max-md:px-2 max-md:text-xs"
            >
              Call {SITE.phone.display}
            </a>
          </div>
        </div>
      </PageHero>

      <div className="container-x">
        <section className="grid items-start gap-10 py-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.75fr)]">
          <div className="max-md:text-center">
            <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">{hub.page.h2}</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-brand-800/95">
              {hub.page.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="lg:sticky lg:top-28">
            <Photo
              src={CATEGORY_HEROES[hub.page.slug] ?? "/heroes/drainage.jpg"}
              alt={
                hub.id === "drainage"
                  ? "Water and drainage work under a crawl-space house"
                  : hub.id === "restoration"
                    ? "Water-damaged crawl space framing and foundation wall"
                    : "Foundation framing and supports under a crawl-space house"
              }
              aspect="aspect-[3/4]"
            />
          </div>
        </section>

        <section className="pb-4 max-md:text-center">
          <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">
            Services in this category
          </h2>
          <p className="mt-2 max-w-2xl text-brand-800/85 max-md:mx-auto">
            These are the only services in this category. Each one links to its own page.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </section>

        <p className="mt-10 text-sm text-brand-800/80">
          <Link href={PRIMARY_HUB.href} className="font-semibold text-brand-600 hover:text-signal-dark">
            {PRIMARY_HUB.label} →
          </Link>
        </p>

        <Cta />
      </div>
    </>
  );
}
