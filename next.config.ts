import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/AV",
  assetPrefix: "/AV/",
  env: {
    NEXT_PUBLIC_BASE_PATH: "/AV",
  },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
