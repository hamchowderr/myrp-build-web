import type { NextConfig } from "next";
import { createMDX as createFumaMDX } from "fumadocs-mdx/next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

// All MDX (docs + blog) is owned by fumadocs-mdx via content collections.
const withFumaMDX = createFumaMDX({});

export default withFumaMDX(nextConfig);
