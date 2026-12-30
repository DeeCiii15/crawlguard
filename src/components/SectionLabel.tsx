import type { ReactNode } from "react";

/** Green homepage kicker. Matches the Featured project and Google reviews labels. */
export function SectionLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`text-sm font-semibold uppercase tracking-[0.18em] text-signal ${className}`}>
      {children}
    </p>
  );
}
