import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/wedding/classic" },
        { source: "/invite", destination: "/wedding/classic" },
        { source: "/invitation.html", destination: "/wedding/classic" },
        { source: "/index.html", destination: "/wedding/emerald" },
      ],
    };
  },
};

export default nextConfig;
