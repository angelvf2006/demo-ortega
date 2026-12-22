import type { NextConfig } from "next";
const config: NextConfig = { images: { remotePatterns: [new URL("https://ortegadental.es/wp-content/uploads/**")] } };
export default config;
