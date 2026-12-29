/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_DIST_DIR || '.next',
  outputFileTracingRoot: __dirname,
  images: {
    // Photos ship in two pre-built sizes, so no image service is needed.
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    deviceSizes: [420, 840, 1800],
    imageSizes: [96, 256],
  },
  async headers() {
    return [
      {
        source: '/photos/optimized/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
}

module.exports = nextConfig
