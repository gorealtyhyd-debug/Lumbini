import type { NextConfig } from "next";

/**
 * Fully static site — `next build` writes plain HTML/CSS/JS to `out/`.
 * No server code runs at request time, so it can be hosted on any static host
 * (Netlify, Vercel static, S3/CloudFront, GitHub Pages, cPanel, etc.).
 */
const nextConfig: NextConfig = {
  output: "export",
  // Static export has no image-optimisation server; images are pre-sized in /public/images.
  images: { unoptimized: true },
  // `/about` -> `/about/index.html` — works on every static host without rewrites.
  trailingSlash: true,
  // Cache Components / Partial Prefetching are not supported with static export.
  cacheComponents: false,
  partialPrefetching: false,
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
