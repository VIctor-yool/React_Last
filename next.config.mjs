/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    domains: ["*"], // 외부이미지 호스트 등록 ("*"을 넣으면 전체 허용")
  },
};

export default nextConfig;
