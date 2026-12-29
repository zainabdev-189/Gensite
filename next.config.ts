import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    cacheComponents: true,
    images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pinimg.com",
        port: ""
      },
      {
        hostname: "fine-butterfly-211.convex.cloud",
        protocol: "https",
        port: ""
      }
    ],
  },
  experimental: {
    agentFeedback: true,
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
