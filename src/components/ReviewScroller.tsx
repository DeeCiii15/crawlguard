"use client";

import { useRef, type ReactNode } from "react";

function Chevron({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="size-4" aria-hidden>
      {direction === "prev" ? (
        <path
          fillRule="evenodd"
          d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
          clipRule="evenodd"
        />
      ) : (
        <path
          fillRule="evenodd"
          d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
          clipRule="evenodd"
        />
      )}
    </svg>
  );
}

export function ReviewScroller({ children }: { children: ReactNode }) {
  const scroller = useRef<HTMLUListElement>(null);

  const scrollByCard = (direction: -1 | 1) => {
    const node = scroller.current;
    if (!node) return;
    const card = node.querySelector("li");
    const amount = card ? card.getBoundingClientRect().width + 12 : node.clientWidth * 0.8;
    node.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <div className="flex items-center gap-2 md:block">
      <button
        type="button"
        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-brand-200 bg-white text-brand-900 shadow-sm md:hidden"
        aria-label="Previous reviews"
        onClick={() => scrollByCard(-1)}
      >
        <Chevron direction="prev" />
      </button>
      <ul
        ref={scroller}
        data-scroll-row
        className="grid min-w-0 flex-1 gap-4 md:grid-cols-2 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:justify-start max-md:gap-3 max-md:overflow-x-auto max-md:overscroll-x-contain max-md:pb-1"
      >
        {children}
      </ul>
      <button
        type="button"
        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-brand-200 bg-white text-brand-900 shadow-sm md:hidden"
        aria-label="Next reviews"
        onClick={() => scrollByCard(1)}
      >
        <Chevron direction="next" />
      </button>
    </div>
  );
}
