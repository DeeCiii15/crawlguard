import { SERVICES, getService, type Service } from "./services";

/**
 * Information architecture mirrors the Google Business Profile.
 *
 * Homepage = primary category (Waterproofing service) and the only page that
 * links to waterproofing services.
 * Each secondary category has one page, and that page is the only page that
 * links to its services.
 * A service page links up to its parent hub. It does not link to a service
 * in another category, or sideways to a sibling.
 */

export type Hub = {
  id: "waterproofing" | "drainage" | "foundation" | "restoration";
  label: string;
  navLabel: string;
  href: string;
  description: string;
  gbpName: string;
  serviceSlugs: readonly string[];
  page?: {
    slug: string;
    metaTitle: string;
    metaDescription: string;
    h1: string;
    h2: string;
    lede: string;
    intro: string[];
  };
};

export const HUBS: readonly Hub[] = [
  {
    id: "waterproofing",
    label: "Waterproofing services",
    navLabel: "Waterproofing",
    href: "/#waterproofing",
    description:
      "Crawl space encapsulation, repair, moisture control, vapor barriers, dehumidification, monitoring, and mold and moisture evaluation for Florence homes.",
    gbpName: "Waterproofing service",
    serviceSlugs: [
      "crawl-space-encapsulation",
      "crawl-space-repair",
      "crawl-space-moisture-control",
      "crawl-space-vapor-barrier",
      "crawl-space-dehumidifier-installation",
      "crawl-space-moisture-monitoring",
      "crawl-space-mold-and-moisture-evaluation",
    ],
  },
  {
    id: "drainage",
    label: "Drainage services",
    navLabel: "Drainage",
    href: "/service-category/drainage-service",
    description:
      "Interior crawl space drainage, sump pump installation, and sump basin and discharge for water that collects under the house.",
    gbpName: "Drainage services",
    serviceSlugs: [
      "french-drain-installation",
      "sump-pump-installation",
      "sump-basin-and-discharge",
    ],
    page: {
      slug: "drainage-service",
      metaTitle: "Drainage Services in Florence, SC",
      metaDescription:
        "Drainage services in Florence, SC. Interior crawl space drains, sump pumps, and discharge lines that move storm water out from under the house.",
      h1: "Drainage in Florence, SC",
      h2: "Drainage Services",
      lede: "Move liquid water out of the crawl space. This is drainage, separate from waterproofing and separate from foundation repair services.",
      intro: [
        "Drainage services are how CrawlGuard handles water you can see: storm water and groundwater that collect under a Florence house. Waterproofing services slow vapor and humidity. They do not empty a crawl space that floods. This category covers three jobs, and only these three: an interior crawl space drain, a sump pump, and the basin and discharge line that get the water outside.",
        "Florence lots are flat. Rain does not always run off, so it finds the low opening under the house and sits there. After a hard Pee Dee storm, that water is still under the floor the next day. A liner laid over it traps it against the wood.",
        "The drain goes where the water actually enters, not in a standard trench that ignores the crawl space. We do not call a drain an encapsulation, and we do not treat a humid crawl space with no liquid water as a drainage job. If the inspection shows vapor and summer humidity, that work belongs under waterproofing services.",
      ],
    },
  },
  {
    id: "foundation",
    label: "Foundation repair services",
    navLabel: "Foundation Repair",
    href: "/service-category/foundation-repair-service",
    description:
      "Foundation repair, joists, sagging floors, piers and posts, and sill and framing repair under Florence crawl-space homes.",
    gbpName: "Foundation repair services",
    serviceSlugs: [
      "foundation-repair",
      "structural-floor-joist-repair",
      "sagging-floor-repair",
      "pier-and-post-repair",
      "sill-and-framing-repair",
    ],
    page: {
      slug: "foundation-repair-service",
      metaTitle: "Foundation Repair Services in Florence, SC",
      metaDescription:
        "Foundation repair services in Florence, SC. Joists, sagging floors, piers, posts, and sill framing under crawl-space homes, scoped separately from waterproofing.",
      h1: "Foundation Repair in Florence, SC",
      h2: "Foundation Repair Services",
      lede: "Repair the structure under a crawl-space home after moisture or settlement has already changed it.",
      intro: [
        "Foundation repair services cover the structure under a Florence house: the foundation itself, the joists and girders, the piers and posts, the sill and rim framing, and a floor that sags because that structure moved. Waterproofing keeps a crawl space dry. Drainage moves liquid water out. Neither one lifts a floor or replaces a rotten joist. Those repairs live here, each as its own service.",
        "The houses are pier homes and brick ranches on crawl spaces. Decades of humid air, a missing ground cover, and the occasional storm take the strength out of the lumber and the mortar. The floor eases down until a door drags or a hallway dips.",
        "We name the member that failed. A settled pier, a soft sill, and a cracked joist are different repairs, and a low floor is not automatically all three. Drying the crawl space is recommended when damp wood is why the structure failed, and that recommendation stays with waterproofing services on its own page.",
      ],
    },
  },
  {
    id: "restoration",
    label: "Water damage and restoration",
    navLabel: "Water Damage",
    href: "/service-category/water-damage-restoration",
    description:
      "Water damage and restoration for Florence crawl spaces, including mold cleanup and restoration after water or growth has already damaged the space.",
    gbpName: "Water damage and restoration",
    serviceSlugs: ["mold-cleanup-and-restoration"],
    page: {
      slug: "water-damage-restoration",
      metaTitle: "Water Damage and Restoration in Florence, SC",
      metaDescription:
        "Water damage and restoration in Florence, SC. Mold cleanup and restoration for crawl spaces after water or growth has already damaged the wood and the space.",
      h1: "Water Damage and Restoration in Florence, SC",
      h2: "Water Damage and Restoration",
      lede: "Clean and restore a crawl space after water or mold has already changed the wood and the air under the house.",
      intro: [
        "Water damage and mold damage both show up under Florence houses after a leak, a storm, or a long humid season. The wood stays wet, the joists stain, and the first floor can smell musty. Waterproofing slows vapor and humidity. Drainage moves standing water out. When the crawl space has already been marked, the work is to clean what the water or the growth left behind and restore the space so it can stay in use.",
        "Mold cleanup and restoration is that work. We clean growth and residue from the framing and the crawl space surfaces, then restore the framing so it can be inspected, dried, and kept in service. Drying the crawl space, closing vents, or repairing soft wood still belong with their own services when the inspection shows that work is also needed.",
        "Florence summers keep crawl spaces humid, and a storm can leave water under a house that was dry the week before. Homes near Timrod Park and out toward Quinby show the same pattern: damp wood, a musty first floor, and growth that returns if the moisture is left in place. Cleanup is scoped to what we find. It is not sold as a substitute for drainage or encapsulation.",
      ],
    },
  },
] as const;

const listed = HUBS.flatMap((hub) => hub.serviceSlugs);
const unique = new Set(listed);
if (unique.size !== listed.length) {
  throw new Error("A service is listed under more than one GBP category.");
}
for (const service of SERVICES) {
  if (!unique.has(service.slug)) {
    throw new Error(`Service "${service.slug}" is not assigned to a GBP category.`);
  }
}
for (const slug of listed) {
  if (!SERVICES.some((service) => service.slug === slug)) {
    throw new Error(`Category lists "${slug}", but that service has no page.`);
  }
}

export const PRIMARY_HUB = HUBS[0];
export const SECONDARY_HUBS = HUBS.filter((hub) => hub.page);

export function hubBySlug(slug: string): Hub | undefined {
  return HUBS.find((hub) => hub.page?.slug === slug);
}

export function parentHub(serviceSlug: string): Hub {
  const hub = HUBS.find((item) => item.serviceSlugs.includes(serviceSlug));
  if (!hub) throw new Error(`No category for service "${serviceSlug}".`);
  return hub;
}

export function servicesIn(hub: Hub): Service[] {
  return hub.serviceSlugs.map((slug) => {
    const service = getService(slug);
    if (!service) throw new Error(`Missing service "${slug}".`);
    return service;
  });
}
