import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { PRIMARY_HUB, SECONDARY_HUBS, servicesIn } from "@/content/categories";
import { CategoryBand, WaterproofingCircles } from "@/components/ServiceCircles";
import { Photo } from "@/components/Photo";
import { GetInspired } from "@/components/GetInspired";
import { GoogleReviews } from "@/components/GoogleReviews";
import { Cta } from "@/components/Cta";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { getProject } from "@/content/projects";
import { ServiceAreaMap } from "@/components/ServiceAreaMap";
import Image from "next/image";
import { ImageViewer } from "@/components/ImageViewer";
import { SectionLabel } from "@/components/SectionLabel";
import { AboutRow } from "@/components/AboutRow";
import { socialTags } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Waterproofing Services in Florence, SC | CrawlGuard" },
  description:
    "Florence waterproofing for crawl spaces: encapsulation, repair, moisture control, vapor barriers, dehumidification, monitoring, and mold and moisture evaluation. Drainage services, foundation repair services, and water damage and restoration are separate categories.",
  alternates: { canonical: "/" },
  ...socialTags({
    title: "Waterproofing Services in Florence, SC | CrawlGuard",
    description:
      "Florence waterproofing for crawl spaces: encapsulation, repair, moisture control, vapor barriers, dehumidification, monitoring, and mold and moisture evaluation. Drainage services, foundation repair services, and water damage and restoration are separate categories.",
    path: "/",
  }),
};

export default function HomePage() {
  const waterproofing = servicesIn(PRIMARY_HUB);
  const featured = getProject("sample-full-scope-florence");
  const stills = featured?.photos.slice(1, 4) ?? [];

  return (
    <>
      <HeroBackdrop />
      <section id="hero" className="relative z-10 isolate overflow-hidden text-white">
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25"
          aria-hidden
        />
        <div className="container-x relative py-12 sm:py-20 md:py-28">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Waterproofing Services in Florence, SC
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
              We stop moisture in the crawl space before it reaches the floors, the framing,
              and the air in the house.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 max-md:flex-nowrap max-md:items-stretch">
              <Link
                href="/schedule-inspection"
                className="inline-flex items-center justify-center rounded-lg bg-signal px-6 py-3.5 text-center font-semibold text-white shadow-lg transition hover:bg-signal-dark max-md:flex-1 max-md:whitespace-nowrap max-md:px-2 max-md:text-xs"
              >
                Schedule an Inspection
              </Link>
              <a
                href={`tel:${SITE.phone.tel}`}
                className="inline-flex items-center justify-center rounded-lg border border-white/40 px-6 py-3.5 text-center font-semibold text-white transition hover:bg-white/10 max-md:flex-1 max-md:whitespace-nowrap max-md:px-2 max-md:text-xs"
              >
                Call {SITE.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="waterproofing" className="relative z-10 scroll-mt-28 border-b border-brand-100 bg-white">
        <div className="container-x pb-10 pt-8 lg:pb-4 lg:pt-0">
          <p className="mb-6 text-center text-sm font-semibold uppercase tracking-[0.18em] text-signal-dark md:sr-only md:mb-0">
            Waterproofing services
          </p>
          <WaterproofingCircles services={waterproofing} />
        </div>
      </section>

      <section id="categories" className="relative z-10 scroll-mt-28 overflow-x-hidden border-b border-brand-100 bg-white">
        <div className="container-x pt-12 text-center">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-signal max-md:text-center">Other services</h2>
        </div>
        <CategoryBand hubs={SECONDARY_HUBS} />
      </section>

      <section id="about" aria-labelledby="about-heading" className="relative z-10 scroll-mt-28 overflow-x-hidden bg-white">
        <div className="container-x space-y-16 pt-16 pb-8">
          <AboutRow from="right" className="grid items-center gap-10 lg:grid-cols-2">
            <div className="max-md:text-center">
              <SectionLabel as="h1" id="about-heading" className="max-md:text-center">
                About us
              </SectionLabel>
              <h2 className="mt-2 text-2xl font-bold text-brand-900 max-md:text-center md:text-3xl">
                Who we are
              </h2>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-brand-800/95">
                <p>
                  CrawlGuard grew out of custom home construction. Building houses from the ground up
                  made one thing clear: what happens underneath a home affects everything above it.
                  Foundations, footings, floor systems, drainage, framing, and moisture control all
                  work together. That understanding is what led to CrawlGuard.
                </p>
                <p>
                  Most homeowners never think about the crawl space until something shows up in the
                  house. A musty smell. Floors that feel uneven. Humidity that keeps climbing. Wood
                  that starts to soften. Water after a storm. By then the problem has often been
                  developing for years. Homeowners deserve to understand why it exists, and what can
                  be done about it.
                </p>
                <p>
                  A crawl space is not a separate room under the house. It is tied to the foundation,
                  the floor system, the drainage, the plumbing, the HVAC, the air upstairs, and the
                  framing. When one of those is off, the rest of the house feels it. CrawlGuard was
                  built to look at that whole system, explain what is actually happening, and protect
                  the home from the ground up.
                </p>
              </div>
            </div>
            <figure className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-black/15 bg-mist shadow-lg">
              <figcaption className="px-6 text-center text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
                Owner photo to be added
              </figcaption>
            </figure>
          </AboutRow>

          <AboutRow from="left" className="grid items-center gap-10 lg:grid-cols-2">
            <figure className="relative order-2 aspect-[16/10] lg:order-1">
              <Image
                src="/about/van.png"
                alt="CrawlGuard service van"
                fill
                sizes="(min-width: 1024px) 36rem, 100vw"
                className="object-contain object-left"
              />
              <ImageViewer src="/about/van.png" alt="CrawlGuard service van" />
            </figure>
            <div className="order-1 max-md:text-center lg:order-2">
              <h2 className="text-2xl font-bold text-brand-900 max-md:text-center md:text-3xl">What we do</h2>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-brand-800/95">
                <p>
                  CrawlGuard treats crawl space moisture in Florence as a building problem. We seal
                  the space with a continuous liner and best-in-class vapor barrier materials, then
                  hold humidity down with an AprilAire crawl space dehumidifier sized to the house.
                  Where storm water is the issue, a Zoeller sump pump and a discharged basin move
                  that water out before anything is sealed. Encapsulation, repair, monitoring, and
                  mold and moisture evaluation follow what the inspection finds.
                </p>
                <p>
                  The failure pattern changes across Florence. Older and historic homes near
                  downtown Florence and Timrod Park often have open soil, aging brick piers, and
                  decades of humid air that soften sills and joists. Newer homes near Irby Street
                  and Third Loop Road more often show a thin or poorly sealed liner, wet
                  insulation, and condensation on ducts after a Pee Dee summer. Drainage services,
                  foundation repair services, and water damage and restoration stay on their own
                  pages when water is standing, the structure has moved, or the crawl space needs
                  mold cleanup.
                </p>
              </div>
            </div>
          </AboutRow>
        </div>
      </section>

      {featured && (
        <>
        <div className="section-fade-band section-fade-white-mist" aria-hidden />
        <section aria-labelledby="featured-heading" className="relative z-10 bg-mist">
          <div className="container-x pt-8 md:hidden">
            <p className="mb-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-signal">
              Featured project
            </p>
          </div>
          <div className="container-x grid items-center gap-10 pb-10 md:pt-8 lg:grid-cols-5">
            <Photo
              aspect="aspect-[4/3] lg:aspect-[5/4]"
              className="lg:col-span-3"
              src={featured.photos[0]?.src}
              label={featured.photos[0]?.label}
              labelClassName="max-md:hidden"
              shot={featured.photos[0]?.shot}
              alt={featured.photos[0]?.alt}
            />
            <div className="max-md:text-center lg:col-span-2">
              <p className="hidden text-sm font-semibold uppercase tracking-[0.18em] text-signal md:block">
                Featured project
              </p>
              <h2 id="featured-heading" className="mt-3 hidden text-3xl font-bold text-brand-900 md:block md:text-4xl">
                {featured.town}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-brand-800/95 md:text-lg">
                <p>
                  Under this Florence house, storm water sat in the crawl space, the first floor
                  smelled musty, and a hallway had gone soft over damp joists. An interior drain and
                  sump pump went in first, so the water had a way out.
                </p>
                <p>
                  The crawl space was then encapsulated, and a dehumidifier was set to hold the
                  humidity down. Softened joists were sistered with new lumber, and the floor was
                  brought back onto sound supports.
                </p>
              </div>
              <Link
                href={`/projects/${featured.slug}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-signal-dark"
              >
                See the Florence project
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
          {stills.length > 0 && (
            <div className="container-x grid grid-cols-3 gap-2 pb-8 sm:gap-4">
              {stills.map((photo) => (
                <div key={photo.caption} className="overflow-hidden rounded-2xl border border-black/15 bg-white shadow-lg max-md:aspect-[4/3]">
                  <Photo
                    aspect="aspect-[4/3] max-md:aspect-auto max-md:h-full"
                    className="rounded-none"
                    src={photo.src}
                    label={photo.label}
                    shot={photo.shot}
                    alt={photo.alt}
                  />
                  <p className="px-2 py-2 text-center text-[11px] font-semibold text-brand-900 max-md:hidden sm:px-4 sm:py-3 sm:text-left sm:text-sm">{photo.caption}</p>
                </div>
              ))}
            </div>
          )}
        </section>
        <div className="section-fade-band section-fade-mist-white" aria-hidden />
        </>
      )}

      <GetInspired />
      <div className="section-fade-band section-fade-white-mist max-md:h-3" aria-hidden />
      <div className="relative z-10">
        <GoogleReviews />
      </div>

      <div className="section-fade-band section-fade-mist-white" aria-hidden />
      <div className="section-gap-white" aria-hidden />

      <ServiceAreaMap sectionLabel />

      <div className="relative z-10 bg-white">
        <div className="container-x">
          <Cta revealBackground />
        </div>
      </div>
    </>
  );
}
