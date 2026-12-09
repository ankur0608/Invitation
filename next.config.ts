import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/invitation.html" },
        { source: "/invite", destination: "/invitation.html" },
      ],
    };
  },
};

export default nextConfig;
