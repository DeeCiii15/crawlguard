import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/site";
import { HUBS, PRIMARY_HUB } from "@/content/categories";

function Logo() {
  return (
    <Link href="/" className="flex items-center" aria-label={`${SITE.name} home`}>
      <Image
        src="/logo-nav.png"
        alt=""
        width={271}
        height={190}
        preload
        className="h-16 w-auto sm:h-20"
      />
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/95 backdrop-blur">
      <div className="container-x flex h-24 items-center justify-between gap-4">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          <div className="group relative">
            <Link
              href={PRIMARY_HUB.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-brand-900 hover:bg-brand-50"
            >
              Services
            </Link>
            <div className="invisible absolute left-0 top-full w-72 rounded-xl border border-brand-100 bg-white p-2 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              {HUBS.map((hub) => (
                <Link
                  key={hub.id}
                  href={hub.href}
                  className="block rounded-lg px-3 py-2 text-sm text-brand-900 hover:bg-brand-50"
                >
                  {hub.label}
                </Link>
              ))}
            </div>
          </div>
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-brand-900 hover:bg-brand-50"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${SITE.phone.tel}`}
            className="hidden text-sm font-semibold text-brand-900 lg:block"
          >
            {SITE.phone.display}
          </a>
          <Link
            href="/schedule-inspection"
            className="hidden rounded-lg bg-signal px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-signal-dark md:block"
          >
            Schedule an Inspection
          </Link>

          {/* Mobile menu (no JS) */}
          <details className="relative md:hidden">
            <summary
              className="cursor-pointer rounded-lg border border-brand-100 px-3 py-2 text-sm font-medium text-brand-900"
              aria-label="Menu"
            >
              Menu
            </summary>
            <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-brand-100 bg-white p-2 shadow-xl">
              {HUBS.map((hub) => (
                <Link
                  key={hub.id}
                  href={hub.href}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-brand-900 hover:bg-brand-50"
                >
                  {hub.label}
                </Link>
              ))}
              <Link href="/projects" className="mt-1 block rounded-lg px-3 py-2 font-medium hover:bg-brand-50">
                Projects
              </Link>
              <Link href="/service-areas" className="block rounded-lg px-3 py-2 font-medium hover:bg-brand-50">
                Service areas
              </Link>
              <Link href="/#about" className="block rounded-lg px-3 py-2 font-medium hover:bg-brand-50">
                About
              </Link>
              <Link
                href="/schedule-inspection"
                className="mt-2 block rounded-lg bg-signal px-3 py-2 text-center font-semibold text-white"
              >
                Schedule an Inspection
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
