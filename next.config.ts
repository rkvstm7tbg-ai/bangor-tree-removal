import type { NextConfig } from "next";

const vercelAppHost = "bangor-tree-removal.vercel.app";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // Send the default Vercel hostname to the canonical custom domain so
      // search engines only index bangortreeremoval.com.
      {
        source: "/:path*",
        has: [{ type: "host", value: vercelAppHost }],
        destination: "https://bangortreeremoval.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      // Belt and suspenders: any *.vercel.app host (production alias or previews)
      // is marked noindex even if a redirect is bypassed.
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<vercelhost>.*\\.vercel\\.app)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
