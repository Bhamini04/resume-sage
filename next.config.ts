import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Force Turbopack to only look within the project folder for packages and lockfiles
  turbopack: {
    root: path.resolve(process.cwd()),
  },
};

export default nextConfig;
