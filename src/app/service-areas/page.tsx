import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MARKETS } from "@/content/markets";
import { HUBS } from "@/content/categories";
import { Cta } from "@/components/Cta";
import { PageHero } from "@/components/PageHero";
import { ServiceAreaMap } from "@/components/ServiceAreaMap";
import { HUB_IMAGES, SERVICE_AREA_HERO } from "@/lib/heroes";
import { pageTitle, socialTags } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Service Areas around Florence, SC",
  description:
    "CrawlGuard is based in Florence, SC and serves Florence County and the surrounding Pee Dee. Projects also reach the Columbia and Myrtle Beach areas.",
  alternates: { canonical: "/service-areas" },
  ...socialTags({
    title: pageTitle("Service Areas around Florence, SC"),
    description:
      "CrawlGuard is based in Florence, SC and serves Florence County and the surrounding Pee Dee. Projects also reach the Columbia and Myrtle Beach areas.",
    path: "/service-areas",
    image: { url: SERVICE_AREA_HERO, alt: "Florence neighborhood street" },
  }),
};

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero image={SERVICE_AREA_HERO}>
        <h1 className="max-w-3xl text-3xl font-extrabold text-white md:text-5xl">
          Areas we serve
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          Florence is home base. We work across Florence County and the nearby Pee Dee, and we
          also take projects farther out when the schedule allows.
        </p>
      </PageHero>

      <div className="container-x py-14">
        <section aria-label="Areas we serve">
          <div className="grid gap-5 md:grid-cols-3">
            {MARKETS.map((market) => (
              <article
                key={market.slug}
                id={market.slug}
                className="scroll-mt-28 rounded-2xl border border-brand-100 bg-white p-6"
              >
                <h2 className="text-xl font-bold text-brand-900">{market.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-800/85">{market.lede}</p>
                <p className="mt-4 text-sm font-semibold text-brand-900">
                  Counties: {market.counties.join(", ")}
                </p>
                <p className="mt-2 text-sm text-brand-700">{market.towns.join(" · ")}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <ServiceAreaMap directoryLink={false} />

      <div className="container-x py-14">
        <section>
          <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">What we do in these areas</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {HUBS.map((hub) => (
              <Link
                key={hub.id}
                href={hub.href}
                className="group relative isolate flex min-h-[18rem] flex-col justify-end overflow-hidden rounded-2xl p-6 text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <Image
                  src={HUB_IMAGES[hub.id] ?? "/hero-encapsulation.jpg"}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 24rem, 100vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                <span
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/25"
                  aria-hidden
                />
                <span className="relative max-md:text-center">
                  <span className="block text-lg font-bold leading-snug">{hub.label}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-white/90">
                    {hub.description}
                  </span>
                  <span className="mt-4 block text-sm font-semibold text-white">View →</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <Cta />
      </div>
    </>
  );
}
