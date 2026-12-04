import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This is the account-level Pages repository, so the site is served at /.
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
