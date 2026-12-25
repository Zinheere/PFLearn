import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/modules/:slug",
        destination: "/pilotModules/:slug",
        permanent: true,
      },
      {
        source: "/controllerModules/:slug",
        destination: "/controller/:slug",
        permanent: true,
      },
      {
        source: "/pilotModules/:slug",
        destination: "/pilot/:slug",
        permanent: true,
      }
    ];
  },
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
