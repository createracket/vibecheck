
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
  allowedDevOrigins: [
    'https://9004-firebase-studio-1755070720392.cluster-6dx7corvpngoivimwvvljgokdw.cloudworkstations.dev',
    'https://9000-firebase-studio-1755070720392.cluster-6dx7corvpngoivimwvvljgokdw.cloudworkstations.dev'
  ]
};

export default nextConfig;
