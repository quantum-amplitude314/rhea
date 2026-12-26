import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No "This is NOT the Next.js you know" block in AGENTS.md; `next dev` removes an existing one.
  agentRules: false,
  experimental: {
    // Security warnings only, in `next dev` and `next build`. Also writes a short block to AGENTS.md;
    // setting this to false removes the warnings and the block.
    agentUpgrade: "security",
    // Should be off by default; set explicitly because some tools, such as create-next-app, turn it on.
    agentFeedback: false,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

initOpenNextCloudflareForDev();
