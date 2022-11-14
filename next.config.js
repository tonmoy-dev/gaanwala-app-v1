/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['ibb.co', 'res.cloudinary.com', 'i.ibb.co'],
  },
  reactStrictMode: true,
  swcMinify: true,
}

module.exports = nextConfig
