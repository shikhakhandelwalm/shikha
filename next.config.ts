import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/", destination: "/data-portfolio.html", permanent: false }];
  },
};

export default nextConfig;
