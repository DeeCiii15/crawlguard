/** Decorative hero photos. Location pages share the service-area image. */
export const SERVICE_HEROES: Record<string, string> = {
  "crawl-space-encapsulation": "/hero-encapsulation.jpg",
  "crawl-space-repair": "/heroes/crawl-space-repair.jpg",
  "crawl-space-moisture-control": "/heroes/moisture-control.jpg",
  "crawl-space-vapor-barrier": "/heroes/vapor-barrier.jpg",
  "crawl-space-dehumidifier-installation": "/heroes/dehumidifier.jpg",
  "crawl-space-moisture-monitoring": "/heroes/monitoring.jpg",
  "crawl-space-mold-and-moisture-evaluation": "/heroes/mold-eval.jpg",
  "french-drain-installation": "/heroes/french-drain.jpg",
  "sump-pump-installation": "/heroes/sump-pump.jpg",
  "sump-basin-and-discharge": "/heroes/sump-basin.jpg",
  "foundation-repair": "/heroes/foundation-repair.jpg",
  "sagging-floor-repair": "/heroes/sagging-floor.jpg",
  "structural-floor-joist-repair": "/heroes/joist-repair.jpg",
  "pier-and-post-repair": "/heroes/pier-post.jpg",
  "sill-and-framing-repair": "/heroes/sill-framing.jpg",
  "mold-cleanup-and-restoration": "/heroes/mold-cleanup.jpg",
};

export const CATEGORY_HEROES: Record<string, string> = {
  "drainage-service": "/heroes/drainage.jpg",
  "foundation-repair-service": "/heroes/foundation.jpg",
  "water-damage-restoration": "/heroes/water-damage.jpg",
};

export const HUB_IMAGES: Record<string, string> = {
  waterproofing: "/hero-encapsulation.jpg",
  drainage: "/heroes/drainage.jpg",
  foundation: "/heroes/foundation.jpg",
  restoration: "/heroes/water-damage.jpg",
};

export const SERVICE_AREA_HERO = "/heroes/service-areas.jpg";
export const PROJECTS_HERO = "/hero-encapsulation.jpg";
export const CTA_IMAGE = "/hero-encapsulation.jpg";

/** Body photos for service pages. Separate from the hero images. */
export const SERVICE_PHOTOS: Record<string, string> = {
  "crawl-space-encapsulation": "/services/crawl-space-encapsulation.jpg",
  "crawl-space-repair": "/services/crawl-space-repair.jpg",
  "crawl-space-moisture-control": "/services/crawl-space-moisture-control.jpg",
  "crawl-space-vapor-barrier": "/services/crawl-space-vapor-barrier.jpg",
  "crawl-space-dehumidifier-installation": "/services/crawl-space-dehumidifier-installation.jpg",
  "crawl-space-moisture-monitoring": "/services/crawl-space-moisture-monitoring.jpg",
  "crawl-space-mold-and-moisture-evaluation": "/services/crawl-space-mold-and-moisture-evaluation.jpg",
  "french-drain-installation": "/services/french-drain-installation.jpg",
  "sump-pump-installation": "/services/sump-pump-installation.jpg",
  "sump-basin-and-discharge": "/services/sump-basin-and-discharge.jpg",
  "foundation-repair": "/services/foundation-repair.jpg",
  "sagging-floor-repair": "/services/sagging-floor-repair.jpg",
  "structural-floor-joist-repair": "/services/structural-floor-joist-repair.jpg",
  "pier-and-post-repair": "/services/pier-and-post-repair.jpg",
  "sill-and-framing-repair": "/services/sill-and-framing-repair.jpg",
  "mold-cleanup-and-restoration": "/services/mold-cleanup-and-restoration.jpg",
};

export function serviceHero(slug: string) {
  return SERVICE_HEROES[slug] ?? "/hero-encapsulation.jpg";
}

export function servicePhoto(slug: string) {
  return SERVICE_PHOTOS[slug];
}
