import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This folder is the app root, even if a lockfile exists further up.
  turbopack: { root: __dirname },
  serverExternalPackages: ["@electric-sql/pglite"],
  // Keeps the development badge away from the phone menu bar.
  devIndicators: { position: "top-right" },
  // Room for one piece of an uploaded file, and the longest forms.
  experimental: { serverActions: { bodySizeLimit: "4.4mb" } },
  outputFileTracingIncludes: { "/cv": ["./db/default-cv.pdf"] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
