import Image from "next/image";
import { ImageViewer } from "./ImageViewer";

/**
 * Photo slot. With `src` it renders the real image (put files under /public).
 * Without `src` it renders a labeled placeholder; `shot` doubles as the client's shot list.
 * Do NOT present stock/AI imagery as real completed work, real crew, or real before/afters.
 */
export function Photo({
  shot,
  src,
  alt,
  className = "",
  aspect = "aspect-[4/3]",
  compact = false,
  label,
  labelClassName = "",
  shadowClass = "shadow-lg",
  zoomable = true,
}: {
  shot?: string;
  src?: string;
  alt?: string;
  className?: string;
  aspect?: string;
  /** Small placeholder (cards): hides the shot-list text. */
  compact?: boolean;
  /** Optional Before/During/After tag. */
  label?: string;
  /** Extra classes on the Before/During/After tag. */
  labelClassName?: string;
  /** Shadow utility. Pass a tighter value when neighboring photos sit close together. */
  shadowClass?: string;
  /** Mobile tap-to-zoom. Turn off when the photo sits inside a link. */
  zoomable?: boolean;
}) {
  if (src) {
    return (
      <figure
        className={`relative overflow-hidden rounded-2xl border border-black/15 bg-brand-100 ${shadowClass} ${aspect} ${className}`}
      >
        <Image
          src={src}
          alt={alt ?? ""}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        {label && (
          <span className={`pointer-events-none absolute left-3 top-3 z-[2] rounded-full bg-brand-950/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white ${labelClassName}`}>
            {label}
          </span>
        )}
        {zoomable && <ImageViewer src={src} alt={alt ?? ""} />}
      </figure>
    );
  }

  return (
    <figure
      className={`relative overflow-hidden rounded-2xl border border-black/15 bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 ${shadowClass} ${aspect} ${className}`}
      aria-label="Placeholder photo"
    >
      <svg
        aria-hidden
        viewBox="0 0 64 64"
        className="absolute right-4 top-4 h-8 w-8 text-white/30"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <rect x="6" y="16" width="52" height="38" rx="5" />
        <circle cx="32" cy="35" r="10" />
        <path d="M22 16l4-7h12l4 7" />
      </svg>
      {label && (
        <span className={`absolute left-3 top-3 rounded-full bg-brand-950/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white ${labelClassName}`}>
          {label}
        </span>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 bg-black/35 p-3 text-xs leading-relaxed text-white/90 md:p-4">
        <span className="block font-semibold uppercase tracking-wider text-signal">
          Placeholder photo
        </span>
        {!compact && shot}
      </figcaption>
    </figure>
  );
}
