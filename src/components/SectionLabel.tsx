import type { ReactNode } from "react";

/** Green homepage kicker. Matches the Featured project and Google reviews labels. */
export function SectionLabel({
  children,
  className = "",
  as: Tag = "p",
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: "p" | "h1" | "h2";
  id?: string;
}) {
  return (
    <Tag id={id} className={`text-sm font-semibold uppercase tracking-[0.18em] text-signal ${className}`}>
      {children}
    </Tag>
  );
}
