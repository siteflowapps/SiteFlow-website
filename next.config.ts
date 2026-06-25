import type { NextConfig } from "next";

// Static export — emits ./out/ on `next build`, suitable for S3+CloudFront
// hosting (no Node.js runtime). Trade-offs:
//   - No `getServerSideProps`, no API routes, no `revalidate`
//   - Next.js Image optimization disabled (images.unoptimized=true) — images
//     are served as-is from S3 + CF edge cache. For higher-quality image
//     pipelines later, pre-process via a CI step or move images to a CDN.
//   - Routing is client-side via App Router; deep URLs require the SPA
//     fallback configured in the CloudFront distribution (403/404 → /index.html).
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Trailing slash matches the S3 convention where /about/ → /about/index.html.
  trailingSlash: true,
  poweredByHeader: false,
};

export default nextConfig;
