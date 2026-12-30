import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/content/services";
import { serviceHero } from "@/lib/heroes";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative isolate flex min-h-[18rem] flex-col justify-end overflow-hidden rounded-2xl p-6 text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
    >
      <Image
        src={serviceHero(service.slug)}
        alt=""
        fill
        sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition duration-300 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/25" aria-hidden />
      <span className="relative max-md:text-center">
        <span className="block text-lg font-bold leading-snug">{service.name}</span>
        <span className="mt-2 block text-sm leading-relaxed text-white/90">{service.lede}</span>
        <span className="mt-4 block text-sm font-semibold text-white">Learn more →</span>
      </span>
    </Link>
  );
}
