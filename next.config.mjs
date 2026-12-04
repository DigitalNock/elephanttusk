/** @type {import('next').NextConfig} */
const nextConfig = {
  // GSAP ScrollTrigger + Three.js scenes are set up once per mount; strict-mode
  // double mounting in dev only adds noise, so it is turned off.
  reactStrictMode: false,
};

export default nextConfig;
