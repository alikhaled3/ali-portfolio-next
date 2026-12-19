/** @type {import('next').NextConfig} */
// Hosted on GitHub Pages at https://alikhaled3.github.io/ali-portfolio-next,
// so production builds are a static export served under the repo's path.
const isProd = process.env.NODE_ENV === 'production';
const basePath = isProd ? '/ali-portfolio-next' : '';

module.exports = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // Hide the floating Next.js dev indicator in the corner during `next dev`.
  devIndicators: false,
  // Read by src/lib/asset.ts to prefix files from /public.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
