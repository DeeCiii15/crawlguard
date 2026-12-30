"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

export function ImageViewer({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="absolute inset-0 z-[1] cursor-zoom-in md:hidden"
        aria-label={alt ? `View larger photo: ${alt}` : "View larger photo"}
        onClick={() => setOpen(true)}
      />
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={() => setOpen(false)}
          >
            <p id={titleId} className="sr-only">
              {alt || "Photo"}
            </p>
            <button
              type="button"
              className="absolute right-4 top-4 z-10 inline-flex size-12 items-center justify-center rounded-full bg-white text-3xl font-semibold leading-none text-brand-900 shadow-lg"
              aria-label="Close photo"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
            <div className="relative h-[min(82vh,42rem)] w-full max-w-3xl">
              <Image src={src} alt={alt} fill sizes="100vw" className="object-contain" />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
