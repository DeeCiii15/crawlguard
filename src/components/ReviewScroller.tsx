"use client";

import type { ReactNode } from "react";

export function ReviewScroller({ children }: { children: ReactNode }) {
  return (
    <ul
      data-scroll-row
      className="grid gap-4 md:grid-cols-2 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-4 max-md:overflow-x-auto max-md:pb-1"
    >
      {children}
    </ul>
  );
}
