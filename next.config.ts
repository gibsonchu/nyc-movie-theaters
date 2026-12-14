import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "nycmovietheaters.vercel.app" }],
        destination: "https://nycmovietheaters.inspacesstudio.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
