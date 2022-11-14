/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['ibb.co', 'i.ibb.co'],
  },
  // audio: {
  //   domains: ['drive.google.com'],
  // },
  reactStrictMode: true,
  swcMinify: true,
}

module.exports = nextConfig
