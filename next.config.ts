import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/storybook.html" },
        { source: "/invite", destination: "/storybook.html" },
        { source: "/invitation.html", destination: "/wedding/classic" },
        { source: "/index.html", destination: "/wedding/emerald" },
      ],
    };
  },
};

export default nextConfig;
