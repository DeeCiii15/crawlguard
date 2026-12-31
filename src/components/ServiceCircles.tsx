"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Hub } from "@/content/categories";
import type { Service } from "@/content/services";

const PHOTOS: Record<string, string> = {
  "crawl-space-encapsulation": "/circles/crawl-space-encapsulation.jpg",
  "crawl-space-repair": "/circles/crawl-space-repair.jpg",
  "crawl-space-moisture-control": "/circles/crawl-space-moisture-control.jpg",
  "crawl-space-vapor-barrier": "/circles/crawl-space-vapor-barrier.jpg",
  "crawl-space-dehumidifier-installation": "/circles/crawl-space-dehumidifier-installation.jpg",
  "crawl-space-moisture-monitoring": "/circles/crawl-space-moisture-monitoring.jpg",
  "crawl-space-mold-and-moisture-evaluation": "/circles/crawl-space-mold-and-moisture-evaluation.jpg",
  drainage: "/circles/drainage.jpg",
  foundation: "/circles/foundation.jpg",
  restoration: "/circles/water-damage.jpg",
};

function PhotoButton({ src, size }: { src: string; size: string }) {
  return (
    <span className={`relative block overflow-hidden rounded-full border-2 border-white bg-brand-900 shadow-[0_14px_28px_rgba(16,16,16,0.28)] ring-4 ring-white ${size}`}>
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 1024px) 144px, (min-width: 640px) 128px, 112px"
        className="object-cover transition duration-300 group-hover:scale-110"
      />
    </span>
  );
}

export function WaterproofingCircles({ services }: { services: readonly Service[] }) {
  return (
    <ul className="relative z-10 grid grid-cols-2 justify-items-center gap-x-3 gap-y-8 sm:grid-cols-4 lg:-mt-[5.5rem] lg:grid-cols-7">
      {services.map((service, index) => (
        <li
          key={service.slug}
          className={`w-full max-w-40 ${
            index === services.length - 1 ? "max-sm:col-span-2 max-sm:justify-self-center" : ""
          }`}
        >
          <Link
            href={`/services/${service.slug}`}
            className="group flex flex-col items-center text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
          >
            <PhotoButton
              src={PHOTOS[service.slug]}
              size="mx-auto h-28 w-28 sm:h-32 sm:w-32 lg:h-36 lg:w-36"
            />
            <span className="mt-3 text-sm font-semibold leading-snug text-brand-900 group-hover:text-brand-700">
              {service.name}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const CATEGORY_LINE: Record<Hub["id"], string> = {
  waterproofing: "",
  drainage: "Drains, sump pumps, and a way out for the water.",
  foundation: "Joists, piers, sills, and floors that have moved.",
  restoration: "Mold cleanup and restoration after water or growth.",
};

const CATEGORY_FOCUS: Record<Hub["id"], string> = {
  waterproofing: "object-center",
  drainage: "object-[center_58%]",
  foundation: "object-[28%_center]",
  restoration: "object-center",
};

const DESKTOP_STACK: Record<number, string> = {
  0: "md:translate-x-[calc(100%+1rem)]",
  1: "md:translate-x-0",
  2: "md:-translate-x-[calc(100%+1rem)]",
};

export function CategoryBand({ hubs }: { hubs: readonly Hub[] }) {
  const band = useRef<HTMLUListElement>(null);
  const [phase, setPhase] = useState<"idle" | "ready" | "in">("idle");

  useEffect(() => {
    const node = band.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      setPhase("in");
      return;
    }

    setPhase("ready");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && entry.intersectionRatio >= 0.55) {
          setPhase("in");
          observer.disconnect();
        }
      },
      { threshold: [0.55, 0.75] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="container-x py-10">
      <ul
        ref={band}
        className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3 md:gap-4"
      >
        {hubs.map((hub, index) => {
          const fromRight = hubs.length - 1 - index;
          return (
            <li
              key={hub.id}
              className={`transition-transform duration-700 ease-out motion-reduce:transition-none ${
                phase === "ready"
                  ? `${index === hubs.length - 1 ? "max-md:translate-x-[110%]" : "max-md:-translate-x-[110%]"} ${DESKTOP_STACK[index] ?? "md:translate-x-0"}`
                  : "translate-x-0"
              } ${phase === "in" ? "max-md:[transition-delay:var(--mobile-delay)] md:[transition-delay:var(--desktop-delay)]" : ""}`}
              style={{
                ["--mobile-delay" as string]: `${index * 140}ms`,
                ["--desktop-delay" as string]: `${fromRight * 140}ms`,
                transitionDelay: phase === "in" ? undefined : "0ms",
                zIndex: phase === "ready" ? index + 1 : undefined,
              }}
            >
              <Link
                href={hub.href}
                className="group block cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <span className="relative block aspect-[16/9] overflow-hidden bg-brand-900 md:aspect-square">
                  <Image
                    src={PHOTOS[hub.id]}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 20rem, 100vw"
                    className={`object-cover transition duration-300 group-hover:scale-105 ${CATEGORY_FOCUS[hub.id]}`}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" aria-hidden />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-5 py-4 text-white md:px-4 md:py-3">
                    <span className="min-w-0">
                      <span className="block text-xl font-bold underline-offset-4 group-hover:underline md:text-lg lg:text-xl">{hub.label}</span>
                      <span className="mt-1 block text-sm leading-snug text-white/90">{CATEGORY_LINE[hub.id]}</span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-sm font-semibold text-white/90 underline-offset-4 group-hover:text-white group-hover:underline">
                      View →
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
