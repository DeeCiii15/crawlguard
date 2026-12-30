import Link from "next/link";
import { Photo } from "./Photo";
import { SectionLabel } from "./SectionLabel";

const PAIRS = [
  {
    title: "Encapsulation",
    href: "/projects/sample-encapsulation-florence",
    before: {
      src: "/projects/samples/before-vapor.jpg",
      alt: "Sample stand-in: bare crawl space before encapsulation",
    },
    after: {
      src: "/projects/samples/encapsulation.jpg",
      alt: "Sample stand-in: crawl space after encapsulation",
    },
  },
  {
    title: "Moisture control",
    href: "/projects/sample-vapor-barrier-darlington",
    before: {
      src: "/projects/samples/moisture-control.jpg",
      alt: "Sample stand-in: damp crawl space before moisture control",
    },
    after: {
      src: "/projects/samples/dehumidifier.jpg",
      alt: "Sample stand-in: dehumidifier after moisture control",
    },
  },
  {
    title: "Full crawl space",
    href: "/projects/sample-full-scope-florence",
    before: {
      src: "/projects/samples/featured-before.jpg",
      alt: "Sample stand-in: wet crawl space before the full scope",
    },
    after: {
      src: "/projects/samples/featured-after.jpg",
      alt: "Sample stand-in: encapsulated crawl space after the full scope",
    },
  },
  {
    title: "Drainage",
    href: "/projects/sample-drainage-conway",
    before: {
      src: "/projects/samples/before-drainage.jpg",
      alt: "Sample stand-in: standing water before drainage",
    },
    after: {
      src: "/projects/samples/basin.jpg",
      alt: "Sample stand-in: sump basin and discharge after drainage",
    },
  },
  {
    title: "Foundation repair",
    href: "/projects/sample-foundation-lexington",
    before: {
      src: "/projects/samples/before-foundation.jpg",
      alt: "Sample stand-in: failed pier before foundation repair",
    },
    after: {
      src: "/projects/samples/foundation.jpg",
      alt: "Sample stand-in: steel beam and posts after foundation repair",
    },
  },
  {
    title: "Joist repair",
    href: "/projects/sample-full-scope-florence",
    before: {
      src: "/projects/samples/mold-eval.jpg",
      alt: "Sample stand-in: damaged joists before repair",
    },
    after: {
      src: "/projects/samples/featured-joists.jpg",
      alt: "Sample stand-in: sistered joists after repair",
    },
  },
  {
    title: "Sagging floor",
    href: "/projects/sample-sagging-floor-florence",
    before: {
      src: "/projects/samples/before-foundation.jpg",
      alt: "Sample stand-in: settled support before sagging floor repair",
    },
    after: {
      src: "/projects/samples/sagging.jpg",
      alt: "Sample stand-in: adjustable posts after sagging floor repair",
    },
  },
  {
    title: "Moisture monitoring",
    href: "/projects/sample-monitoring-lake-city",
    before: {
      src: "/projects/samples/moisture-control.jpg",
      alt: "Sample stand-in: humid crawl space before monitoring",
    },
    after: {
      src: "/projects/samples/monitoring.jpg",
      alt: "Sample stand-in: moisture sensor after monitoring install",
    },
  },
] as const;

/**
 * Running strip of sample stand-in before-and-after pairs.
 * Tiles link to sample projects. These are not CrawlGuard job photos.
 */
export function GetInspired() {
  const strip = [...PAIRS, ...PAIRS];

  return (
    <section
      id="our-work"
      className="relative z-10 scroll-mt-28 bg-white py-8 max-md:pb-3"
      aria-labelledby="inspired-heading"
    >
      {/* Legacy anchors from the previous "Get inspired" name. */}
      <span id="inspired" className="sr-only scroll-mt-28" />
      <span id="get-inspired" className="sr-only scroll-mt-28" />
      <div className="container-x flex flex-wrap items-end justify-between gap-4">
        <div className="max-md:w-full">
          <SectionLabel className="max-md:text-center">Projects</SectionLabel>
          <h2 id="inspired-heading" className="mt-2 scroll-mt-28 text-2xl font-bold text-brand-900 max-md:text-center md:text-3xl">
            Work we are proud of
          </h2>
        </div>
        <Link href="/projects" className="hidden text-sm font-semibold text-brand-600 hover:text-signal-dark md:inline">
          View projects
        </Link>
      </div>

      <div className="marquee-band mt-8 py-5 max-md:mt-3 max-md:pt-1 max-md:pb-3">
        <div className="marquee-track gap-8 px-6">
          {strip.map((pair, index) => (
            <Link
              key={`${pair.title}-${index}`}
              href={pair.href}
              className="block w-[22rem] shrink-0 sm:w-[28rem]"
              tabIndex={index >= PAIRS.length ? -1 : undefined}
              aria-hidden={index >= PAIRS.length ? true : undefined}
            >
              <div className="grid grid-cols-2 gap-3">
                <Photo
                  src={pair.before.src}
                  alt={index >= PAIRS.length ? "" : pair.before.alt}
                  label="Before"
                  aspect="aspect-[4/3]"
                  compact
                  zoomable={false}
                  shadowClass="shadow-[0_4px_10px_rgba(16,16,16,0.12)]"
                />
                <Photo
                  src={pair.after.src}
                  alt={index >= PAIRS.length ? "" : pair.after.alt}
                  label="After"
                  aspect="aspect-[4/3]"
                  compact
                  zoomable={false}
                  shadowClass="shadow-[0_4px_10px_rgba(16,16,16,0.12)]"
                />
              </div>
              <p className="mt-3 text-sm font-semibold text-brand-900">{pair.title}</p>
            </Link>
          ))}
        </div>
      </div>
      <div className="container-x mt-2 flex justify-end md:hidden">
        <Link href="/projects" className="text-sm font-semibold text-brand-600 hover:text-signal-dark">
          View projects
        </Link>
      </div>
    </section>
  );
}
