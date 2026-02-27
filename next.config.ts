import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "admin.ahsan-aleem.dev",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
