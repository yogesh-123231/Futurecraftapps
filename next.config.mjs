/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    // Google Play icons for the "More from the studio" dock
    remotePatterns: [{ protocol: "https", hostname: "play-lh.googleusercontent.com" }],
  },
};

export default nextConfig;
