/** @type {import('next').NextConfig} */
const nextConfig = {
  // A stray lockfile in the home directory confuses Next's root detection.
  outputFileTracingRoot: __dirname,
  images: {
    domains: ['images.ctfassets.net', 'res.cloudinary.com'],
    formats: ['image/webp', 'image/avif'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
