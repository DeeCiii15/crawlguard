import type { Metadata } from "next";
import { SITE } from "@/lib/site";

const defaultShareImage = {
  url: "/hero-encapsulation.jpg",
  alt: "Sealed crawl space under a Florence home",
} as const;

export function pageTitle(title: string) {
  return `${title} | ${SITE.name}`;
}

export function socialTags({
  title,
  description,
  path,
  image = defaultShareImage,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title,
      description,
      url: path,
      images: [{ url: image.url, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
