"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { HUBS } from "@/content/categories";
import { NAV_LINKS, SITE } from "@/lib/site";

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-5" aria-hidden>
      <path strokeLinecap="round" d="M4 8h16M4 16h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-5" aria-hidden>
      <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-full border border-brand-100 text-brand-900"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      {mounted && open && createPortal(
        <div id="mobile-nav" className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="absolute inset-0 bg-black/40" aria-label="Close menu" onClick={close} />
          <div className="absolute inset-0 flex flex-col bg-white px-5 pb-6 pt-4">
            <div className="mb-4 flex items-center justify-between border-b border-brand-100 pb-4">
              <Link href="/" aria-label={`${SITE.name} home`} onClick={close}>
                <Image src="/logo-nav.png" alt="" width={271} height={190} className="h-14 w-auto" />
              </Link>
              <button
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-full border border-brand-100 text-brand-900"
                aria-label="Close menu"
                onClick={close}
              >
                <CloseIcon />
              </button>
            </div>

            <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto" aria-label="Mobile">
              <button
                type="button"
                className="flex items-center justify-between border-b border-brand-100 py-4 text-left text-2xl font-semibold text-brand-900"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((value) => !value)}
              >
                Services
                <span aria-hidden className={`text-lg transition ${servicesOpen ? "rotate-180" : ""}`}>
                  ▾
                </span>
              </button>
              {servicesOpen && (
                <div className="border-b border-brand-100 py-2">
                  {HUBS.map((hub) => (
                    <Link
                      key={hub.id}
                      href={hub.href}
                      className="block py-2 text-lg text-brand-800"
                      onClick={close}
                    >
                      {hub.label}
                    </Link>
                  ))}
                </div>
              )}
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border-b border-brand-100 py-4 text-2xl font-semibold text-brand-900"
                  onClick={close}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={`tel:${SITE.phone.tel}`}
                className="inline-flex w-full items-center justify-center rounded-lg border border-brand-100 px-4 py-3.5 text-center font-semibold text-brand-900"
                onClick={close}
              >
                Call {SITE.phone.display}
              </a>
              <Link
                href="/schedule-inspection"
                className="inline-flex w-full items-center justify-center rounded-lg bg-signal px-4 py-3.5 text-center font-semibold text-white"
                onClick={close}
              >
                Schedule an Inspection
              </Link>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
