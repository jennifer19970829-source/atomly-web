/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Image optimization (later: configure remotePatterns for news source thumbnails)
  images: {
    remotePatterns: [
      // {
      //   protocol: 'https',
      //   hostname: '**.cloudinary.com',
      // },
    ],
  },

  // Security headers — minimum baseline
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },

  // Redirect www → apex
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.atomly.app' }],
        destination: 'https://atomly.app/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
