import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages deployment
  output: "export",

  // GitHub Pages serves from /findyourfeathers-public-preview/ subpath
  // For local dev, this is ignored; for production build, assets resolve correctly
  basePath: process.env.NODE_ENV === "production" ? "/findyourfeathers-public-preview" : "",

  // Disable image optimization (incompatible with static export)
  images: {
    unoptimized: true,
  },

  // Trailing slashes for clean GitHub Pages URLs
  trailingSlash: true,

  // Stops Next's build from handing an upgrade to an AI agent; upgrades come as pinned, tested PRs.
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
