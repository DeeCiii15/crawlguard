/**
 * Market hubs. Florence is the core market (where the Google profile can realistically
 * rank in the map pack). Columbia and Myrtle Beach are extended markets that rely on
 * organic pages, reviews, and paid; their copy must stay honest that service is travelled to.
 *
 * Copy here is a FIRST DRAFT. Local specifics (housing stock, drainage, projects, reviews)
 * must be replaced with verified facts and real projects as they come in. Do not clone these
 * pages into a city x service matrix without unique content on each.
 */

export type Market = {
  slug: string;
  name: string;
  tier: "core" | "extended";
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  towns: string[];
  /** Counties named on the service-areas page. */
  counties: string[];
  paragraphs: string[];
  /** Service slugs to feature first on this market's page. */
  featured: string[];
  localPoints: { title: string; body: string }[];
};

export const MARKETS: Market[] = [
  {
    slug: "florence-sc",
    name: "Florence & the Pee Dee",
    tier: "core",
    metaTitle: "Crawl Space & Foundation Moisture Defense in Florence, SC",
    metaDescription:
      "CrawlGuard serves Florence, SC and the Pee Dee: crawl space encapsulation, vapor barriers, dehumidifiers, moisture monitoring, French drains, sump pumps, foundation repair, and floor leveling.",
    h1: "Crawl Space & Foundation Moisture Defense in Florence, SC",
    lede: "Florence is home base. We protect homes across the Pee Dee from the moisture that damages crawl spaces, floors, and foundations.",
    towns: [
      "Florence",
      "Quinby",
      "Timmonsville",
      "Effingham",
      "Pamplico",
      "Lake City",
      "Darlington",
      "Hartsville",
      "Society Hill",
      "Scranton",
      "Olanta",
      "Johnsonville",
      "Marion",
      "Mullins",
    ],
    counties: ["Florence County", "Darlington County", "Marion County"],
    paragraphs: [
      "The Pee Dee's warm, humid summers and heavy seasonal rain make moisture the number one enemy of homes built over crawl spaces. Damp air, wet soil, and slow-draining low spots can keep the space under a home wet for months, then show up as musty odors, soft floors, mold, and structural wear.",
      "CrawlGuard focuses on that problem. We handle the sealing, drying, drainage, and structural repairs under your home, and we offer monitoring so you can tell it's working.",
    ],
    featured: [
      "crawl-space-encapsulation",
      "foundation-repair",
      "crawl-space-dehumidifier-installation",
      "french-drain-installation",
    ],
    localPoints: [
      {
        title: "Humid climate, damp crawl spaces",
        body: "Hot, humid summers push moisture into vented crawl spaces, where it can condense on cooler surfaces.",
      },
      {
        title: "Storm season matters",
        body: "Tropical storms and heavy rain can overwhelm drainage and push water into crawl spaces.",
      },
      {
        title: "Mix of older and newer homes",
        body: "Pee Dee neighborhoods include older homes on pier-and-beam foundations and newer homes over crawl spaces, and both can develop moisture problems.",
      },
    ],
  },
  {
    slug: "columbia-sc",
    name: "Columbia & the Midlands",
    tier: "extended",
    metaTitle: "Crawl Space Encapsulation & Foundation Repair near Columbia, SC",
    metaDescription:
      "CrawlGuard serves the Columbia, SC area with crawl space encapsulation, dehumidifiers, drainage, moisture monitoring, and foundation repair. Schedule an inspection.",
    h1: "Crawl Space & Foundation Moisture Defense in Columbia, SC",
    lede: "We travel from Florence to protect Columbia-area homes from crawl space moisture and the foundation problems it causes.",
    towns: [
      "Columbia",
      "West Columbia",
      "Lexington",
      "Irmo",
      "Blythewood",
      "Elgin",
      "Camden",
      "Sumter",
    ],
    counties: ["Richland County", "Lexington County", "Kershaw County", "Sumter County"],
    paragraphs: [
      "CrawlGuard is based in Florence and schedules projects across the Columbia area. When you reach out, we'll be upfront about timing and what's involved in getting to your home.",
      "Midlands homes face the same moisture issues as the rest of South Carolina: humidity, seasonal rain, and crawl spaces that were built to be vented. We start with an inspection and recommend only what your crawl space needs.",
    ],
    featured: [
      "crawl-space-encapsulation",
      "foundation-repair",
      "crawl-space-dehumidifier-installation",
      "sagging-floor-repair",
    ],
    localPoints: [
      {
        title: "Older neighborhoods",
        body: "Many established Columbia-area neighborhoods have older homes where crawl space moisture and aging supports are common. (Draft: replace with verified local specifics.)",
      },
      {
        title: "Clear about distance",
        body: "We're based in Florence. We'll tell you up front how scheduling works for your area.",
      },
    ],
  },
  {
    slug: "myrtle-beach-sc",
    name: "Myrtle Beach & the Grand Strand",
    tier: "extended",
    metaTitle: "Crawl Space & Foundation Moisture Control near Myrtle Beach, SC",
    metaDescription:
      "CrawlGuard serves the Myrtle Beach and Grand Strand area with moisture control, drainage, sump pumps, and foundation repair. Schedule an inspection.",
    h1: "Crawl Space & Foundation Moisture Defense in Myrtle Beach, SC",
    lede: "Coastal humidity and high groundwater are tough on homes. We travel from Florence to help Grand Strand homeowners control moisture under their homes.",
    towns: [
      "Myrtle Beach",
      "Conway",
      "Surfside Beach",
      "North Myrtle Beach",
      "Murrells Inlet",
      "Socastee",
      "Longs",
      "Loris",
      "Little River",
    ],
    counties: ["Horry County", "Georgetown County"],
    paragraphs: [
      "CrawlGuard is based in Florence and takes on projects across the Grand Strand. When you contact us, we'll talk through timing and logistics up front.",
      "Near the coast, humidity is high and groundwater is closer to the surface, so drainage, sump pumps, and humidity control matter a lot. We'll look at what's under your home and what it needs.",
    ],
    featured: [
      "crawl-space-encapsulation",
      "sump-pump-installation",
      "french-drain-installation",
      "crawl-space-moisture-monitoring",
    ],
    localPoints: [
      {
        title: "Coastal humidity and groundwater",
        body: "Salt-air humidity and shallow groundwater make drainage and humidity control especially important. (Draft: verify what housing types dominate here before expanding.)",
      },
      {
        title: "Clear about distance",
        body: "We're based in Florence. We'll tell you up front how scheduling works for your area.",
      },
    ],
  },
];

export const getMarket = (slug: string) => MARKETS.find((m) => m.slug === slug);

/**
 * One public page for now. A later market page can live at `/service-areas/${slug}`
 * by changing this helper and removing that slug from the redirects in next.config.ts.
 */
export function marketHref(slug: string) {
  return `/service-areas#${slug}`;
}
