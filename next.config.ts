import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repoBase = process.env.NEXT_PUBLIC_BASE_PATH || (isProd ? "/developer-portfolio" : "");

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: repoBase || undefined,
  assetPrefix: repoBase ? `${repoBase}/` : undefined,
  trailingSlash: true,
};

export default nextConfig;
