import Image from "next/image";
import type { ReactNode } from "react";

/** Placeholder shown while a dynamic route reads its URL params. */
export function RouteFallback() {
  return <div className="min-h-[22rem] bg-brand-950" aria-hidden />;
}

/** Photo hero with a dark overlay so the heading and buttons stay readable. */
export function PageHero({
  image,
  children,
}: {
  image: string;
  children: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <Image
        src={image}
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/65 to-black/45" aria-hidden />
      <div className="container-x relative py-14 max-md:text-center md:py-20">{children}</div>
    </section>
  );
}
