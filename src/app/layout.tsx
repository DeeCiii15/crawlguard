import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCallBar } from "@/components/StickyCallBar";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { MARKETS } from "@/content/markets";
import { HUBS } from "@/content/categories";
import { SERVICES } from "@/content/services";
import { socialTags } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Waterproofing Services in Florence, SC`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "CrawlGuard is a Florence, SC waterproofing company for crawl space moisture. Drainage services, foundation repair services, and water damage and restoration are separate categories.",
  // The site stays out of search results until ALLOW_INDEXING=true is set at launch.
  robots: SITE.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "en_US",
    ...socialTags({
      title: `${SITE.name} | Waterproofing Services in Florence, SC`,
      description:
        "CrawlGuard is a Florence, SC waterproofing company for crawl space moisture. Drainage services, foundation repair services, and water damage and restoration are separate categories.",
      path: "/",
    }).openGraph,
  },
  twitter: socialTags({
    title: `${SITE.name} | Waterproofing Services in Florence, SC`,
    description:
      "CrawlGuard is a Florence, SC waterproofing company for crawl space moisture. Drainage services, foundation repair services, and water damage and restoration are separate categories.",
    path: "/",
  }).twitter,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "HomeAndConstructionBusiness",
            "@id": `${SITE.url}/#business`,
            name: SITE.name,
            url: SITE.url,
            telephone: SITE.phone.tel,
            email: SITE.email.address,
            openingHoursSpecification: SITE.hours.schema.map((entry) => ({
              "@type": "OpeningHoursSpecification",
              dayOfWeek: entry.dayOfWeek,
              opens: entry.opens,
              closes: entry.closes,
            })),
            description:
              "Florence, SC waterproofing for crawl spaces. Drainage services, foundation repair services, and water damage and restoration are separate categories.",
            logo: `${SITE.url}/logo.png`,
            image: `${SITE.url}/hero-encapsulation.jpg`,
            // Service-area business: intentionally no street address.
            areaServed: MARKETS.flatMap((m) => m.towns).map((t) => ({
              "@type": "City",
              name: `${t}, SC`,
            })),
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Crawl space and foundation services",
              itemListElement: [
                ...HUBS.map((hub) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: hub.gbpName,
                    url: `${SITE.url}${hub.href}`,
                  },
                })),
                ...SERVICES.map((service) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: service.name,
                    url: `${SITE.url}/services/${service.slug}`,
                  },
                })),
              ],
            },
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-brand-900"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <StickyCallBar />
        <Analytics />
      </body>
    </html>
  );
}
