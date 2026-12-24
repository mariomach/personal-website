/** @type {import('next').NextConfig} */
const isCloudflare = process.env.CF_PAGES === '1' || process.env.WORKERS_CI === '1';

const nextConfig = isCloudflare
  ? {
      output: 'export',
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
