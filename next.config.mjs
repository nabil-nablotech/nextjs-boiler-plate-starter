/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable hot reload in Docker (especially for Windows)
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.watchOptions = {
        poll: 1000, // Check for changes every second (needed for Docker on Windows)
        aggregateTimeout: 300, // Delay before reloading
      };
    }
    return config;
  },
};

export default nextConfig;
