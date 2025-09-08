import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/results',
        destination: '/',
        permanent: false,
        has: [
            {
                type: 'query',
                key: 'data',
                value: '(?<data>.*)',
            },
        ],
        missing: [
             {
                type: 'query',
                key: 'data'
            }
        ]
      },
    ]
  },
};

export default nextConfig;
