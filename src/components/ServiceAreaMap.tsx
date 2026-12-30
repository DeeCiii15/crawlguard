import Link from "next/link";
import { MARKETS, marketHref } from "@/content/markets";

type Pin = {
  slug: string;
  label: string;
  x: number;
  y: number;
  home: boolean;
  labelDx: number;
  labelDy: number;
  anchor?: "start" | "end";
};

const DESKTOP = {
  src: "/maps/sc-service-roads.jpg",
  w: 1180,
  h: 520,
  pins: [
    { slug: "florence-sc", label: "Florence", x: 59.23, y: 27.02, home: true, labelDx: 16, labelDy: 5 },
    { slug: "columbia-sc", label: "Columbia", x: 19.99, y: 43.49, home: false, labelDx: 14, labelDy: -16 },
    { slug: "myrtle-beach-sc", label: "Myrtle Beach", x: 86.26, y: 69.76, home: false, labelDx: -14, labelDy: -16 },
  ] satisfies Pin[],
};

const MOBILE = {
  src: "/maps/sc-service-roads-mobile.jpg",
  w: 1180,
  h: 780,
  pins: [
    { slug: "florence-sc", label: "Florence", x: 59.26, y: 26.05, home: true, labelDx: 12, labelDy: -16 },
    { slug: "columbia-sc", label: "Columbia", x: 20.01, y: 37.03, home: false, labelDx: -10, labelDy: 4, anchor: "end" },
    { slug: "myrtle-beach-sc", label: "Myrtle Beach", x: 86.29, y: 54.54, home: false, labelDx: 4, labelDy: -28, anchor: "end" },
  ] satisfies Pin[],
};

function MapPins({
  pins,
  mapW,
  mapH,
  scale,
}: {
  pins: readonly Pin[];
  mapW: number;
  mapH: number;
  scale: number;
}) {
  return (
    <>
      {pins.map((pin) => {
        const market = MARKETS.find((item) => item.slug === pin.slug);
        if (!market) return null;
        const cx = (pin.x / 100) * mapW;
        const cy = (pin.y / 100) * mapH;
        const anchor = pin.anchor ?? (pin.labelDx < 0 ? "end" : "start");
        return (
          <a key={pin.slug} href={marketHref(market.slug)} aria-label={`${pin.label} service area`}>
            <circle
              cx={cx}
              cy={cy}
              r={(pin.home ? 9 : 7.5) * scale}
              fill={pin.home ? "#3f641c" : "#5b812f"}
              stroke="#ffffff"
              strokeWidth={2.5 * scale}
            />
            <text
              x={cx + pin.labelDx * scale}
              y={cy + pin.labelDy * scale}
              textAnchor={anchor}
              fill="#1a1a1a"
              fontSize={18 * scale}
              fontWeight="700"
              stroke="#f6f9f0"
              strokeWidth={4 * scale}
              paintOrder="stroke"
            >
              {pin.label}
            </text>
          </a>
        );
      })}
    </>
  );
}

function RoadMap({
  className,
  pinScale,
  slice = false,
  map,
}: {
  className: string;
  pinScale: number;
  slice?: boolean;
  map: typeof DESKTOP | typeof MOBILE;
}) {
  return (
    <svg
      viewBox={`0 0 ${map.w} ${map.h}`}
      preserveAspectRatio={slice ? "xMidYMid slice" : "xMidYMid meet"}
      role="img"
      aria-label="Road map of the Florence, Columbia, and Myrtle Beach service area"
      className={className}
    >
      <image href={map.src} width={map.w} height={map.h} />
      <MapPins pins={map.pins} mapW={map.w} mapH={map.h} scale={pinScale} />
    </svg>
  );
}

function MapCopy({
  compact = false,
  directoryLink = true,
  headingId,
}: {
  compact?: boolean;
  directoryLink?: boolean;
  headingId?: string;
}) {
  return (
    <div className={`relative mx-auto text-center ${compact ? "max-w-[15.5rem] px-2 py-2" : "max-w-md px-4 py-5"}`}>
      <div
        className={`pointer-events-none absolute bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.78)_36%,rgba(255,255,255,0.28)_62%,rgba(255,255,255,0)_78%)] ${
          compact ? "inset-[-10%]" : "inset-[-42%]"
        }`}
        aria-hidden
      />
      <h2
        id={headingId}
        className={`relative font-bold leading-snug text-brand-900 ${compact ? "text-[0.95rem]" : "text-xl md:text-2xl"}`}
      >
        We proudly serve Florence, Richland, and Horry counties and the surrounding Pee Dee area.
      </h2>
      {directoryLink && (
        <Link
          href="/service-areas"
          className={`relative inline-flex rounded-lg bg-signal font-semibold text-white shadow-sm transition hover:bg-signal-dark ${
            compact ? "mt-2.5 px-3.5 py-2 text-xs" : "mt-4 px-5 py-2.5 text-sm"
          }`}
        >
          View all service areas
        </Link>
      )}
    </div>
  );
}

/** Zoomed full-bleed road map of CrawlGuard's core service corridor. */
export function ServiceAreaMap({
  directoryLink = true,
  sectionLabel = false,
  pageTitle = false,
}: {
  directoryLink?: boolean;
  sectionLabel?: boolean;
  pageTitle?: boolean;
}) {
  return (
    <section id="service-areas" aria-label="Areas we serve" className="relative isolate overflow-hidden bg-white">
      {pageTitle && (
        <h1 className="pointer-events-none absolute left-1/2 top-4 z-20 w-[90%] -translate-x-1/2 text-center text-3xl font-extrabold text-brand-900 drop-shadow-[0_1px_10px_rgba(255,255,255,0.95)] md:top-8 md:w-auto md:text-5xl">
          Areas we serve
        </h1>
      )}
      {sectionLabel && (
        <div className="container-x hidden pb-3 pt-8 md:block">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-signal">Areas we serve</h2>
        </div>
      )}
      <div className="relative hidden md:block md:h-[38rem]">
        <RoadMap className="h-full w-full" pinScale={1.2} slice map={DESKTOP} />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white to-transparent" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/70 to-transparent" aria-hidden />
        <div className="absolute left-[51%] top-[54%] z-10 w-[min(28rem,40%)] -translate-x-1/2 -translate-y-1/2">
          <MapCopy directoryLink={directoryLink} headingId="areas-heading" />
        </div>
        <p className="absolute bottom-3 right-5 z-10 text-[11px] text-brand-800/70">
          Map data © OpenStreetMap contributors
        </p>
      </div>

      <div className="md:hidden">
        {pageTitle ? null : sectionLabel ? (
          <h2 className="container-x pb-3 pt-6 text-center text-sm font-semibold uppercase tracking-[0.18em] text-signal">
            Areas we serve
          </h2>
        ) : (
          <h2 className="container-x pb-3 pt-6 text-2xl font-bold text-brand-900">
            Areas we serve
          </h2>
        )}
        <div className="relative">
          <RoadMap className="block h-auto w-full" pinScale={1.85} map={MOBILE} />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white to-transparent" aria-hidden />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white via-white/70 to-transparent" aria-hidden />
          <p className="absolute bottom-1.5 right-2 z-10 text-[9px] text-brand-800/70">
            Map data © OpenStreetMap contributors
          </p>
        </div>
        {directoryLink && (
          <div className="flex justify-center px-4 pb-5 pt-3">
            <Link
              href="/service-areas"
              className="inline-flex rounded-lg bg-signal px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
            >
              View all service areas
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
