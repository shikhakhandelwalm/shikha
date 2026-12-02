import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/", destination: "/data-portfolio.html" }];
  },
};

export default nextConfig;
