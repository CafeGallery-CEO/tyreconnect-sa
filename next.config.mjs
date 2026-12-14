/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export", // static site: builds to ./out, served by Cloudflare
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
