import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { HUBS } from "@/content/categories";
import { MARKETS, marketHref } from "@/content/markets";

export function Footer() {
  return (
    <footer className="relative z-10 bg-brand-950 text-brand-100">
      <div className="container-x flex flex-col items-center py-12 text-center md:hidden">
        <Link href="/" aria-label={SITE.name} className="inline-block rounded-lg bg-white px-3 py-2">
          <Image src="/logo-nav.png" alt={SITE.name} width={271} height={190} className="h-20 w-auto" />
        </Link>
        <p className="mt-4 max-w-sm text-sm">
          Serving Florence, SC and the Pee Dee, with projects across the Columbia and Myrtle
          Beach areas.
        </p>
        <a
          href={`tel:${SITE.phone.tel}`}
          className="mt-4 text-lg font-semibold text-white"
        >
          {SITE.phone.display}
        </a>
        <a
          href={`mailto:${SITE.email.address}`}
          className="mt-2 text-base font-semibold text-white"
        >
          {SITE.email.address}
        </a>
      </div>
      <div className="container-x hidden gap-10 py-14 md:grid md:grid-cols-4">
        <div className="md:col-span-1">
          <Link href="/" aria-label={SITE.name} className="inline-block rounded-lg bg-white px-3 py-2">
            <Image src="/logo-nav.png" alt={SITE.name} width={271} height={190} className="h-20 w-auto" />
          </Link>
          <p className="mt-3 text-sm text-brand-100/80">{SITE.tagline}</p>
          <p className="mt-4 text-sm">
            Serving Florence, SC and the Pee Dee, with projects across the Columbia and Myrtle
            Beach areas.
          </p>
          <a
            href={`tel:${SITE.phone.tel}`}
            className="mt-4 inline-block text-lg font-semibold text-white"
          >
            {SITE.phone.display}
          </a>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-signal">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {HUBS.map((hub) => (
              <li key={hub.id}>
                <Link href={hub.href} className="hover:text-white">
                  {hub.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-signal">Service areas</p>
          <ul className="mt-4 space-y-2 text-sm">
            {MARKETS.map((m) => (
              <li key={m.slug}>
                <Link href={marketHref(m.slug)} className="hover:text-white">
                  {m.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-signal">Get started</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/schedule-inspection" className="hover:text-white">
                Schedule an inspection
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-white">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/#about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/#reviews" className="hover:text-white">
                Google reviews
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-brand-100/60">
        © {SITE.name}. Florence, SC. All rights reserved.
      </div>
    </footer>
  );
}
