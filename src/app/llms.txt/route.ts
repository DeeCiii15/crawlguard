import { HUBS } from "@/content/categories";
import { SERVICES } from "@/content/services";
import { SITE } from "@/lib/site";

function href(path: string) {
  return `${SITE.url}${path}`;
}

function buildLlmsTxt() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> Florence, SC waterproofing company for crawl space moisture. Drainage services and foundation repair services are separate categories. Based in Florence; no public street address.`,
    "",
    `${SITE.name} inspects and treats crawl spaces in Florence and the Pee Dee, and travels for projects around Columbia and Myrtle Beach. Request an inspection at ${href("/schedule-inspection")}.`,
    "",
    "## Contact",
    "",
    `- Phone: ${SITE.phone.display}`,
    `- Email: ${SITE.email.address}${SITE.email.temporary ? " (temporary)" : ""}`,
    `- Hours: ${SITE.hours.display}`,
    `- Base: ${SITE.baseCity}`,
    "",
    "## Service area",
    "",
    "Florence, SC and the surrounding Pee Dee, with projects also around Columbia and Myrtle Beach.",
    "",
    "## Service categories",
    "",
    ...HUBS.map((hub) => `- [${hub.gbpName}](${href(hub.href)}): ${hub.description}`),
    "",
    "## Services",
    "",
    ...SERVICES.map((service) => `- [${service.name}](${href(`/services/${service.slug}`)}): ${service.metaDescription}`),
    "",
    "## Other pages",
    "",
    `- [Home](${href("/")})`,
    `- [Service areas](${href("/service-areas")})`,
    `- [Schedule an inspection](${href("/schedule-inspection")})`,
    `- [Projects](${href("/projects")})`,
    "",
  ];

  return `${lines.join("\n").trim()}\n`;
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
