/** @type {import('next').NextConfig} */
const nextConfig = process.env.CF_PAGES === '1'
  ? {
      output: 'export',
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
