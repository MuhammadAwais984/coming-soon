/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',        // Static HTML export – deploy anywhere (Vercel, Netlify, cPanel)
  trailingSlash: true,     // Needed for static hosting compatibility
  images: {
    unoptimized: true,     // Required for static export
  },
};

module.exports = nextConfig;
