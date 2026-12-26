/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Legacy/broken links still used on pages that must not be edited
      // (e.g. Mortgage Basics "CONTACT US") and on the Refinance page.
      { source: "/contact", destination: "/about/contact", permanent: false },
      { source: "/calculators", destination: "/mortgage-Calculators", permanent: false },
    ];
  },
};

export default nextConfig;
