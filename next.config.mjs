/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // génère un site statique dans ./out → Cloudflare Pages
  images: { unoptimized: true },
  trailingSlash: false,
};

export default nextConfig;
