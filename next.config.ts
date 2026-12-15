import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The browser preview opens the dev server as 127.0.0.1 rather than localhost.
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Photos imported from nudipu.org are served from there until the uploads
    // folder is copied into /public (see WP_UPLOADS_BASE in .env.example).
    remotePatterns: [new URL("https://nudipu.org/wp-content/uploads/**")],
  },
};

export default nextConfig;
