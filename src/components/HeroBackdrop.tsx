"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const IMG_W = 1280;
const IMG_H = 720;

/** Crawl-space photo scaled to the hero crop, then panned downward as the hero scrolls away. */
export function HeroBackdrop() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = layer.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const layout = () => {
      const hero = document.getElementById("hero");
      if (!hero) return;

      const vw = window.innerWidth;
      const heroH = hero.offsetHeight;
      const heroRect = hero.getBoundingClientRect();
      const heroDocTop = heroRect.top + window.scrollY;
      // Match the original hero: object-cover against the hero box, not a taller viewport crop.
      const scale = Math.max(vw / IMG_W, heroH / IMG_H);
      const drawW = IMG_W * scale;
      const drawH = IMG_H * scale;
      const extra = Math.max(0, (drawH - heroH) / 2);

      // Clip to the hero so the photo cannot paint above the sticky header,
      // including during overscroll when a fixed layer would stay put.
      node.style.width = `${vw}px`;
      node.style.height = `${heroH}px`;
      node.style.left = "0px";
      node.style.top = `${heroDocTop}px`;
      node.style.visibility = heroRect.bottom > 0 ? "visible" : "hidden";

      const image = node.firstElementChild as HTMLElement | null;
      if (image) {
        image.style.width = `${drawW}px`;
        image.style.height = `${drawH}px`;
        image.style.left = `${(vw - drawW) / 2}px`;
        image.style.top = `${(heroH - drawH) / 2}px`;
      }

      if (!image) return;
      if (reduce.matches) {
        image.style.transform = "translate3d(0, 0, 0)";
        return;
      }

      const scrolled = Math.min(1, Math.max(0, -heroRect.top / Math.max(1, heroH)));
      const maxPan = Math.min(extra, heroH * 0.28, window.innerHeight * 0.18);
      image.style.transform = `translate3d(0, ${scrolled * maxPan}px, 0)`;
    };

    layout();
    window.addEventListener("scroll", layout, { passive: true });
    window.addEventListener("resize", layout);
    reduce.addEventListener("change", layout);
    return () => {
      window.removeEventListener("scroll", layout);
      window.removeEventListener("resize", layout);
      reduce.removeEventListener("change", layout);
    };
  }, []);

  return (
    <div
      ref={layer}
      className="pointer-events-none absolute z-0 overflow-hidden"
      aria-hidden
      style={{ top: 0, left: 0, width: "100vw", height: "56.25vw" }}
    >
      <div className="absolute">
        <Image
          src="/hero-encapsulation.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
    </div>
  );
}
