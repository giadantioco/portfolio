import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  // Exports en/index.html instead of en.html, so Apache serves /en/ and /it/ as folders.
  trailingSlash: true,
};

export default nextConfig;
