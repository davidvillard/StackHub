/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://stackhub-app.vercel.app",
  outDir: "./public",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: "weekly",
  priority: 0.7,
  // Categories and resource pages are picked up from the build output automatically.
  exclude: ["/search", "/favoritos"],
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
  },
};
