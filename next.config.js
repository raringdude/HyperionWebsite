// GH_PAGES=1 builds a static export served under /HyperionWebsite
// (preview on GitHub Pages); Azure/prod builds are unaffected.
const ghPages = process.env.GH_PAGES === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(ghPages && {
    output: "export",
    basePath: "/HyperionWebsite",
    assetPrefix: "/HyperionWebsite",
  }),
  images: {
    unoptimized: ghPages,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

module.exports = nextConfig;
