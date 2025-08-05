import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.rudrainnovative.com",
        pathname: "**",
      },
    ],
  },
};

export default nextConfig;
