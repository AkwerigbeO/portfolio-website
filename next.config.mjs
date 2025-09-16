/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export', // 👈 new way
  images: {
    unoptimized: true, // 👈 required for static hosting
    remotePatterns: [],
  },
};

export default nextConfig;
