"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Slides the About columns in from one side of the screen when the row enters view. */
export function AboutRow({
  from,
  className,
  children,
}: {
  from: "left" | "right";
  className?: string;
  children: ReactNode;
}) {
  const row = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "ready" | "in">("idle");

  useEffect(() => {
    const node = row.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      setPhase("in");
      return;
    }

    setPhase("ready");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPhase("in");
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);

    const onReduce = () => {
      if (reduce.matches) {
        setPhase("in");
        observer.disconnect();
      }
    };
    reduce.addEventListener("change", onReduce);
    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", onReduce);
    };
  }, []);

  return (
    <div
      ref={row}
      data-from={from}
      className={`about-row ${phase === "ready" ? "about-row-ready" : ""} ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
