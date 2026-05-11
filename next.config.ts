import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.website.dish.co",
        pathname: "/media/**",
      },
    ],
  },
};

export default nextConfig;
