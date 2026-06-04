/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // All imagery is served locally from /public. Remote logos can be added here.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
