import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root so the build never picks up a lockfile from a
  // parent directory.
  turbopack: {
    root: __dirname,
  },
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    // Pull only the animation primitives and icons that are actually used.
    optimizePackageImports: ["motion", "motion/react", "lucide-react"],
  },
};

export default nextConfig;
