import type {NextConfig} from 'next';

/**
 * GITHUB_PAGES=true (set by .github/workflows/deploy.yml) builds a static export that is served
 * from https://<user>.github.io/<repo>/, so every path gets the repo name as a prefix.
 * Locally (npm run dev / build) nothing changes.
 */
const pages = process.env.GITHUB_PAGES === 'true';
const basePath = pages ? `/${process.env.PAGES_REPO ?? 'karthik_portfolio'}` : '';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(pages ? {output: 'export' as const, trailingSlash: true} : {}),
  basePath,
  env: {NEXT_PUBLIC_BASE_PATH: basePath},
  images: {unoptimized: pages, formats: ['image/avif', 'image/webp']},
};

export default nextConfig;
