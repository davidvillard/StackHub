/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Inlined into server and client bundles so "Nuevo" badges match on hydration.
  env: {
    BUILD_DATE: new Date().toISOString(),
  },
  // All images are local (public/images/resources); no remote optimization allowed.
  async headers() {
    return [
      {
        source: "/images/resources/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
