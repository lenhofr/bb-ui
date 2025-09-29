import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Configure for static export so we can host on GitHub Pages
  output: "export",
  images: { unoptimized: true },
  // Trailing slash helps avoid some static hosting routing issues
  trailingSlash: true,
}

export default nextConfig;
