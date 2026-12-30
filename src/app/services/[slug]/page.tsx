import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, getService } from "@/content/services";
import { MARKETS } from "@/content/markets";
import { projectsForService } from "@/content/projects";
import { parentHub } from "@/content/categories";
import { SITE } from "@/lib/site";
import { RecentProjects } from "@/components/RecentProjects";
import { Photo } from "@/components/Photo";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { PageHero, RouteFallback } from "@/components/PageHero";
import { serviceHero, servicePhoto } from "@/lib/heroes";
import { pageTitle, socialTags } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    ...socialTags({
      title: pageTitle(service.metaTitle),
      description: service.metaDescription,
      path: `/services/${service.slug}`,
      image: { url: serviceHero(service.slug), alt: service.h1 },
    }),
  };
}

export default function ServicePage(props: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <ServiceContent params={props.params} />
    </Suspense>
  );
}

async function ServiceContent({
  params,
}: {
  params: PageProps<"/services/[slug]">["params"];
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const parent = parentHub(service.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          serviceType: service.name,
          category: parent.gbpName,
          description: service.metaDescription,
          url: `${SITE.url}/services/${service.slug}`,
          provider: { "@id": `${SITE.url}/#business` },
          areaServed: MARKETS.flatMap((m) => m.towns).map((t) => ({
            "@type": "City",
            name: `${t}, SC`,
          })),
        }}
      />

      {/* Hero */}
      <PageHero image={serviceHero(service.slug)}>
        <div>
          <nav aria-label="Breadcrumb" className="text-sm text-brand-100/80 max-md:hidden">
            <Link href="/" className="hover:text-white">Home</Link> /{" "}
            <Link href={parent.href} className="hover:text-white">{parent.label}</Link>
          </nav>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight md:mt-4 md:text-5xl">
            {service.h1}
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
        {/* What it is, what's included, and a picture */}
        <section className="grid items-start gap-10 py-14 lg:grid-cols-2">
          <div className="max-md:text-center">
            <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">{service.name}</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-brand-800/95">
              {service.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {service.local.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-bold text-brand-900">{service.localHeading}</h3>
                <div className="mt-3 space-y-4 leading-relaxed text-brand-800/95">
                  {service.local.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            )}

            {service.signs.length > 0 && (
              <div className="mt-6">
                <h3 className="font-bold text-brand-900">{service.signsHeading}</h3>
                <ul className="mt-3 grid gap-2 text-left sm:grid-cols-2">
                  {service.signs.map((sign) => (
                    <li key={sign} className="flex gap-2 text-left text-sm text-brand-800">
                      <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                      {sign}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 max-md:text-left">
              <h3 className="text-lg font-bold text-brand-900">What&apos;s included</h3>
              <ul className="mt-4 space-y-5">
                {service.steps.map((step) => (
                  <li key={step.title}>
                    <p className="flex items-center gap-2 font-semibold text-brand-900">
                      <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-signal" />
                      {step.title}
                    </p>
                    <p className="mt-1 pl-4 text-left leading-relaxed text-brand-800/90">{step.body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 text-sm text-brand-800/80">
              <Link href={parent.href} className="font-semibold text-brand-600 hover:text-signal-dark">
                {parent.label} →
              </Link>
            </p>
          </div>
          <div className="lg:sticky lg:top-24">
            <Photo
              src={servicePhoto(service.slug)}
              alt={service.photoShot}
              shot={service.photoShot}
            />
          </div>
        </section>

        <RecentProjects
          title={`Related ${service.name.toLowerCase()} projects`}
          projects={projectsForService(service.slug)}
          seeAllHref={`/projects/service/${service.slug}`}
          seeAllLabel="View all projects"
          className="pb-6"
        />

        {service.faqs.length > 0 && <Faq items={service.faqs} />}

        <Cta />
      </div>
    </>
  );
}
