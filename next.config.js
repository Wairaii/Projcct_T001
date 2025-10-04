/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'inwfile.com',  // อนุญาต domain นี้
        port: '',
        pathname: '/**',  // อนุญาตทุก path ใต้ domain (หรือปรับเฉพาะเจาะจง เช่น '/s-e/**')
      },
      // ถ้ามี domain อื่นๆ (เช่น Unsplash สำหรับ test) เพิ่มที่นี่
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;