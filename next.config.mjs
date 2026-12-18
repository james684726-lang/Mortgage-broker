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
      // Homepage "Tell Us About Yourself" CTA targets /about. No standalone
      // About Us page exists yet, so send visitors to the existing
      // About Us > Contact page. Temporary (307) so a dedicated About page
      // can replace it later once the client supplies approved content.
      { source: "/about", destination: "/about/contact", permanent: false },
      // Legacy/broken links still used on pages that must not be edited
      // (e.g. Mortgage Basics "CONTACT US") and on the Refinance page.
      { source: "/contact", destination: "/about/contact", permanent: false },
      { source: "/calculators", destination: "/mortgage-Calculators", permanent: false },
    ];
  },
};

export default nextConfig;
