import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/AV",
  assetPrefix: "/AV/",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
