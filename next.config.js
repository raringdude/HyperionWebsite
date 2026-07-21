// Always a static export (deployed to Azure Static Web Apps from /out).
// GH_PAGES=1 additionally serves under /HyperionWebsite for the GitHub
// Pages preview at raringdude.github.io/HyperionWebsite.
const ghPages = process.env.GH_PAGES === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  ...(ghPages && {
    basePath: "/HyperionWebsite",
    assetPrefix: "/HyperionWebsite",
  }),
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

module.exports = nextConfig;
