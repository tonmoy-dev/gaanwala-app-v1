/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['ibb.co', 'res.cloudinary.com', 'i.ibb.co', 'images.unsplash.com', 'lh3.googleusercontent.com'],
  },
  reactStrictMode: false,
  // reactStrictMode: true,
  swcMinify: true,
  env: {
    BASE_URL: process.env.CLIENT_URL,
    SERVER_BASE_URL: process.env.SERVER_URL,
  },
}

module.exports = nextConfig
