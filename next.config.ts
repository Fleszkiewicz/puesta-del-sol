import type { NextConfig } from "next";

// Las fotos se sirven desde el bucket de Cloudflare R2 (ver lib/media.ts).
const r2 = process.env.NEXT_PUBLIC_R2_URL ? new URL(process.env.NEXT_PUBLIC_R2_URL) : null;

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  images: {
    remotePatterns: r2
      ? [
          {
            protocol: "https",
            hostname: r2.hostname,
            pathname: `${r2.pathname.replace(/\/+$/, "")}/**`,
          },
        ]
      : [],
  },
  partialPrefetching: true,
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
