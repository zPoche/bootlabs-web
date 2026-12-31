import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statischer Export (Ausgabe in out/), wird per `npm run build:deploy` nach deploy/ kopiert.
  output: "export",
  // /datenschutz wird zu /datenschutz/index.html – passt zu Apache ohne Rewrite-Magie.
  trailingSlash: true,
  // Der Standard-Loader braucht einen Node-Server.
  images: { unoptimized: true },
};

export default nextConfig;
