import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  trailingSlash: false,
  async redirects() {
    return [
      {
        // Nov 2026: Sunrise no longer sells standalone design. Send the old service page to design-build.
        source: '/landscape-design-northern-virginia',
        destination: '/outdoor-living-spaces-northern-virginia',
        permanent: true,
      },
      {
        source: '/old-home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/planting',
        destination: '/landscape-planting-northern-virginia',
        permanent: true,
      },
      {
        source: '/thank-you',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/commercial',
        destination: '/commercial-landscape-maintenance-virginia',
        permanent: true,
      },
      {
        source: '/hardscape',
        destination: '/hardscape-northern-virginia',
        permanent: true,
      },
      {
        source: '/blogs',
        destination: '/blog',
        permanent: true,
      },

      // Recovered from the old Webflow site, which stopped serving these when DNS
      // moved to Vercel on 2026-08-23. They had been 404ing for three weeks.

      // Service page renames (old Webflow slugs)
      { source: '/design', destination: '/outdoor-living-spaces-northern-virginia', permanent: true },
      { source: '/lighting', destination: '/landscape-lighting-northern-virginia', permanent: true },
      { source: '/maintenance-packages', destination: '/landscape-maintenance-northern-virginia', permanent: true },
      { source: '/drainage-erosion-control', destination: '/drainage-solutions-northern-virginia', permanent: true },
      { source: '/ponds-water-features', destination: '/water-features-northern-virginia', permanent: true },
      { source: '/hardscape-and-structures', destination: '/hardscape-northern-virginia', permanent: true },
      { source: '/terms-of-services', destination: '/terms-of-service', permanent: true },

      // Old taxonomy pages
      { source: '/category/35-year-anniversary', destination: '/about-us', permanent: true },
      { source: '/tag/leesburg-lawn-care', destination: '/blog', permanent: true },

      // Blog slug shortening — /blogs/ prefix
      { source: '/blogs/landscape-design-costs-tips-and-budgeting-what-homeowners-need-to-know-northern-virginia', destination: '/blogs/landscape-design-costs-northern-virginia', permanent: true },
      { source: '/blogs/landscape-lighting-cost-design-tips-and-trends-homeowners-should-know-virginia', destination: '/blogs/landscape-lighting-costs-northern-virginia', permanent: true },
      { source: '/blogs/the-ultimate-guide-to-year-round-landscape-maintenance-in-northern-virginia', destination: '/blogs/year-round-landscape-maintenance-northern-virginia', permanent: true },
      { source: '/blogs/snow-plowing-vs-snow-removal-costs-differences-and-what-to-expect', destination: '/blogs/snow-plowing-vs-snow-removal-costs', permanent: true },

      // Same posts under the older /blog/ prefix
      { source: '/blog/landscape-design-costs-tips-and-budgeting-what-homeowners-need-to-know', destination: '/blogs/landscape-design-costs-northern-virginia', permanent: true },
      { source: '/blog/landscape-lighting-cost-design-tips-and-trends-homeowners-should-know', destination: '/blogs/landscape-lighting-costs-northern-virginia', permanent: true },
      { source: '/blog/the-ultimate-guide-to-year-round-landscape-maintenance-in-northern-virginia', destination: '/blogs/year-round-landscape-maintenance-northern-virginia', permanent: true },

      // Targets that were never built — redirected to nearest live page instead of 404
      { source: '/blogs/landscaping-in-northern-virginia-what-grows-best-and-how-to-plan-your-yard', destination: '/landscape-planting-northern-virginia', permanent: true },
      { source: '/blog/landscaping-in-northern-virginia-what-grows-best-and-how-to-plan-your-yard', destination: '/landscape-planting-northern-virginia', permanent: true },
      { source: '/blogs/get-your-outdoor-space-winter-ready-build-the-perfect-cozy-escape', destination: '/blogs/fire-pit-installation', permanent: true },
      { source: '/blogs/get-your-outdoor-space-winter-ready-build-the-perfect-cozy-escape-2', destination: '/blogs/fire-pit-installation', permanent: true },

      // Dec 2026: found in Ahrefs Bot Analytics. Bots (Googlebot, GPTBot, Bing,
      // Applebot) still request these old WordPress/Webflow URLs and got 404s.

      // Old WordPress dated blog posts
      { source: '/:y(\\d{4})/:m(\\d{2})/:d(\\d{2})/snow-removal-northern-virginia', destination: '/commercial-snow-removal-virginia', permanent: true },
      { source: '/:y(\\d{4})/:m(\\d{2})/:d(\\d{2})/landscape-lighting-installation/:rest*', destination: '/landscape-lighting-northern-virginia', permanent: true },
      { source: '/:y(\\d{4})/:m(\\d{2})/:d(\\d{2})/northern-virginia-landscape-lighting', destination: '/landscape-lighting-northern-virginia', permanent: true },
      { source: '/:y(\\d{4})/:m(\\d{2})/:d(\\d{2})/preparing-your-landscape-for-winter', destination: '/blogs/year-round-landscape-maintenance-northern-virginia', permanent: true },
      { source: '/:y(\\d{4})/:m(\\d{2})/:d(\\d{2})/solving-drainage-and-erosion-issues-in-your-landscape', destination: '/drainage-solutions-northern-virginia', permanent: true },
      { source: '/:y(\\d{4})/:m(\\d{2})/:d(\\d{2})/hardscaping-ashburn-and-leesburg-va', destination: '/hardscape-northern-virginia', permanent: true },
      { source: '/:y(\\d{4})/:m(\\d{2})/:d(\\d{2})/how-to-make-grass-greener', destination: '/lawn-care-northern-virginia', permanent: true },
      // Any other dated post goes to the blog index
      { source: '/:y(\\d{4})/:m(\\d{2})/:d(\\d{2})/:rest*', destination: '/blog', permanent: true },

      // Old category and tag archives
      { source: '/category/drainage', destination: '/drainage-solutions-northern-virginia', permanent: true },
      { source: '/category/firepits', destination: '/patio-fire-pit-leesburg-ashburn-great-falls', permanent: true },
      { source: '/category/outdoor-living-space', destination: '/outdoor-living-spaces-northern-virginia', permanent: true },
      { source: '/category/:rest*', destination: '/blog', permanent: true },
      { source: '/tag/:rest*', destination: '/blog', permanent: true },

      // Old service and page slugs
      { source: '/about', destination: '/about-us', permanent: true },
      { source: '/landscape-design', destination: '/outdoor-living-spaces-northern-virginia', permanent: true },
      { source: '/landscape-design-build', destination: '/outdoor-living-spaces-northern-virginia', permanent: true },
      { source: '/landscape-maintenance', destination: '/landscape-maintenance-northern-virginia', permanent: true },
      { source: '/maintenance', destination: '/landscape-maintenance-northern-virginia', permanent: true },
      { source: '/full-service-mowing-and-lawn-care-packages-great-falls-reston-leesburg-ashburn-mclean-vienna-oakton-aldie', destination: '/landscape-maintenance-northern-virginia', permanent: true },
      { source: '/spring-services-reston-virginia', destination: '/landscape-maintenance-northern-virginia', permanent: true },
      { source: '/drainage-and-erosion-control', destination: '/drainage-solutions-northern-virginia', permanent: true },
      { source: '/hardscape-and-structures-northern-virginia', destination: '/hardscape-northern-virginia', permanent: true },
      { source: '/breast-cancer-awareness-month', destination: '/blog', permanent: true },
      { source: '/favicon.ico', destination: '/icon.png', permanent: true },
      // Round 2 (Dec 10 bot log): more old Webflow slugs still requested
      { source: '/our-work', destination: '/outdoor-living-spaces-northern-virginia', permanent: true },
      { source: '/refer-a-friend', destination: '/contact', permanent: true },
      { source: '/landscaping-jobs-northern-va-leesburg-ashburn-sterling', destination: '/career', permanent: true },
      { source: '/landscaping-packages-leesburg-reston-great-falls-ashburn-vienna-va', destination: '/landscape-maintenance-northern-virginia', permanent: true },
      { source: '/outdoor-fire-pits-patios-walkways-retaining-walls-ashburn-leesburg-reston-great-falls-mclean-vienna', destination: '/patio-fire-pit-leesburg-ashburn-great-falls', permanent: true },
      { source: '/spring-fall-clean-ups', destination: '/landscape-maintenance-northern-virginia', permanent: true },
      { source: '/fall_landscaping_northern_virginia', destination: '/landscape-maintenance-northern-virginia', permanent: true },
      { source: '/lawn-care-fairfax-loudoun-county', destination: '/lawn-care-northern-virginia', permanent: true },
      { source: '/landscape-lighting-reston-virginia', destination: '/landscape-lighting-northern-virginia', permanent: true },
      { source: '/landscape-and-gardens/landscaping-company-herndon', destination: '/service-areas/landscaping-herndon-va', permanent: true },
      { source: '/landscape-and-gardens/:rest*', destination: '/landscape-planting-northern-virginia', permanent: true },

      // Blog posts live under /blogs/; bots also ask for /blog/<slug>. Keep last so
      // the specific /blog/ rules above win.
      { source: '/blog/outdoor-living-spaces-northern-virginia', destination: '/outdoor-living-spaces-northern-virginia', permanent: true },
      { source: '/blog/:slug', destination: '/blogs/:slug', permanent: true },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
      },
    ],
  },
}

export default nextConfig
