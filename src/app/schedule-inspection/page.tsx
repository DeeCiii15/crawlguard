import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { InspectionForm } from "@/components/InspectionForm";
import { PageHero } from "@/components/PageHero";
import { pageTitle, socialTags } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Schedule a Crawl Space & Foundation Inspection",
  description:
    "Request a crawl space or foundation inspection in Florence, SC, the Pee Dee, Columbia, or Myrtle Beach. Tell us what you're seeing and we'll follow up.",
  alternates: { canonical: "/schedule-inspection" },
  ...socialTags({
    title: pageTitle("Schedule a Crawl Space & Foundation Inspection"),
    description:
      "Request a crawl space or foundation inspection in Florence, SC, the Pee Dee, Columbia, or Myrtle Beach. Tell us what you're seeing and we'll follow up.",
    path: "/schedule-inspection",
  }),
};

export default function ScheduleInspectionPage() {
  return (
    <>
      <PageHero image="/hero-crawl-space.jpg">
        <h1 className="text-3xl font-extrabold text-white md:text-4xl">
          Schedule an Inspection
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">
          Tell us what you&apos;re noticing under or inside your home. We&apos;ll follow up to
          set up an inspection, look at the cause, and explain your options.
        </p>
      </PageHero>
      <div className="container-x grid gap-12 py-14 md:grid-cols-5">
        <div className="order-2 max-md:text-center md:order-1 md:col-span-2">
          <h2 className="text-2xl font-bold text-brand-900">How to reach us</h2>
          <p className="mt-4 text-brand-800/90">Prefer to talk? Call us:</p>
          <a
            href={`tel:${SITE.phone.tel}`}
            className="mt-1 block text-2xl font-bold text-brand-700"
          >
            {SITE.phone.display}
          </a>
          <p className="mt-6 text-brand-800/90">Or email us:</p>
          <a
            href={`mailto:${SITE.email.address}`}
            className="mt-1 block text-lg font-semibold text-brand-700 underline-offset-2 hover:underline"
          >
            {SITE.email.address}
          </a>
          {SITE.email.temporary && (
            <p className="mt-1 text-xs text-brand-800/70">Temporary address</p>
          )}
          <p className="mt-6 text-brand-800/90">Hours</p>
          <p className="mt-1 text-lg font-semibold text-brand-900">{SITE.hours.display}</p>
          <p className="mt-6 text-sm text-brand-800/80">
            Based in Florence, SC. Serving the Pee Dee, Columbia, and Myrtle Beach areas.
          </p>
        </div>
        <div className="order-1 md:order-2 md:col-span-3">
          <h2 className="mb-4 text-2xl font-bold text-brand-900 max-md:text-center">Request an inspection</h2>
          <InspectionForm />
        </div>
      </div>
    </>
  );
}
