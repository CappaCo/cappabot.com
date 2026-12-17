import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    agentRules: false,
    experimental: { agentUpgrade: false },
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
            "shader.glsl": {
                type: "text",
            },
        },
    },
};

export default nextConfig;
