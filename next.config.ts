import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: [
      'm.media-amazon.com',
      'images-na.ssl-images-amazon.com',
      'images.unsplash.com',
      'cdn.gramedia.com',
      'res.cloudinary.com',
      'localhost',
      'covers.openlibrary.org',
    ],
  },
};

export default nextConfig;
