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
};

export const CATEGORY_HEROES: Record<string, string> = {
  "drainage-service": "/heroes/drainage.jpg",
  "foundation-repair-service": "/heroes/foundation.jpg",
};

export const HUB_IMAGES: Record<string, string> = {
  waterproofing: "/hero-encapsulation.jpg",
  drainage: "/heroes/drainage.jpg",
  foundation: "/heroes/foundation.jpg",
};

export const SERVICE_AREA_HERO = "/heroes/service-areas.jpg";
export const PROJECTS_HERO = "/hero-encapsulation.jpg";
export const CTA_IMAGE = "/hero-encapsulation.jpg";

export function serviceHero(slug: string) {
  return SERVICE_HEROES[slug] ?? "/hero-encapsulation.jpg";
}
