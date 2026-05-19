import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false, // Disables double-mount cycles, speeding up mounts
  typescript: {
    ignoreBuildErrors: true, // Skip TS checks during builds/compilation for speed
  },
  eslint: {
    ignoreDuringBuilds: true, // Skip ESLint checks during builds/compilation for speed
  },
};

export default nextConfig;
