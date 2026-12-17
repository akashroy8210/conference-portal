const path = require("path");
const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

module.exports = (phase) => {
  const isRender = process.env.DEPLOY_TARGET === "render" || process.env.RENDER === "true";
  // Local development and Render use /; the campus export uses /seiscon/.
  const basePath = phase === PHASE_DEVELOPMENT_SERVER || isRender ? "" : "/seiscon";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ||
    (isRender && process.env.RENDER_EXTERNAL_URL) || "https://event.iitg.ac.in/seiscon";

  /** @type {import('next').NextConfig} */
  const config = {
    output: "export",
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
    env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: siteUrl.replace(/\/$/, "") },
    reactStrictMode: true,
    outputFileTracingRoot: path.join(__dirname),
  };
  return config;
};
