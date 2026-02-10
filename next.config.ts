import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/living-in-america",
  assetPrefix: "/living-in-america/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
