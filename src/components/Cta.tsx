"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { SITE } from "@/lib/site";
import { CTA_IMAGE } from "@/lib/heroes";

export function Cta({
  title = "Find out what's happening under your home",
  body = "Tell us what you're seeing. We'll inspect the space, explain what we find, and recommend only what it needs.",
  backgroundImage,
  revealBackground = false,
}: {
  title?: string;
  body?: string;
  backgroundImage?: string;
  revealBackground?: boolean;
}) {
  const card = useRef<HTMLElement>(null);
  const photoLayer = useRef<HTMLDivElement>(null);
  const photo = true;
  const src = backgroundImage ?? CTA_IMAGE;

  useEffect(() => {
    const node = photoLayer.current;
    const frame = card.current;
    if (!node || !frame || !revealBackground || backgroundImage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const move = () => {
      if (reduce.matches) {
        node.style.transform = "translate3d(0, 0, 0)";
        return;
      }
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 while the card is still below the fold, 1 once it has scrolled into view.
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / Math.max(1, vh * 0.55 + rect.height * 0.25)));
      const y = -80 + progress * 112;
      node.style.transform = `translate3d(0, ${y}px, 0)`;
    };

    move();
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", move);
    reduce.addEventListener("change", move);
    return () => {
      window.removeEventListener("scroll", move);
      window.removeEventListener("resize", move);
      reduce.removeEventListener("change", move);
    };
  }, [revealBackground, backgroundImage]);

  return (
    <section
      ref={card}
      className={`relative isolate my-14 overflow-hidden rounded-3xl border border-black/10 p-8 text-white shadow-[0_22px_50px_rgba(16,16,16,0.28)] md:p-12 ${
        photo ? "" : "bg-gradient-to-br from-brand-900 to-brand-700"
      }`}
    >
      {src && (
        <>
          <div
            ref={photoLayer}
            className="absolute inset-x-0 -top-[22%] h-[144%] will-change-transform"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1024px) 72rem, 100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-black/60" aria-hidden />
        </>
      )}
      <div className="relative max-md:text-center">
        <h2 className="max-w-2xl text-2xl font-bold md:text-3xl">{title}</h2>
        <p className={`mt-3 max-w-2xl ${photo ? "text-white/90" : "text-brand-100"}`}>{body}</p>
        <div className="mt-6 flex flex-wrap gap-3 max-md:flex-col max-md:items-stretch">
          <Link
            href="/schedule-inspection"
            className="inline-flex items-center justify-center rounded-lg bg-signal px-6 py-3 text-center font-semibold text-white transition hover:bg-signal-dark max-md:w-full"
          >
            Schedule an Inspection
          </Link>
          <a
            href={`tel:${SITE.phone.tel}`}
            className="inline-flex items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10 max-md:w-full"
          >
            Call {SITE.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
