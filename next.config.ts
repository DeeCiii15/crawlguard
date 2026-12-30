import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/service-areas/florence-sc", destination: "/service-areas", permanent: true },
      { source: "/service-areas/columbia-sc", destination: "/service-areas", permanent: true },
      { source: "/service-areas/myrtle-beach-sc", destination: "/service-areas", permanent: true },
      { source: "/contact", destination: "/schedule-inspection", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
