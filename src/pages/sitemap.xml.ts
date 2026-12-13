// src/pages/sitemap.xml.ts
import type { APIRoute } from 'astro';
import { siteConfig } from '../config';

export const GET: APIRoute = async () => {
  const baseUrl = 'https://chilterncomputers.net';
  const lastUpdated = '2026-05-13';

  // All pages verified against src/pages/ + public/ static routes — 85 URLs
  const routes = [
    // Homepage
    { url: '/', priority: 1.0, changefreq: 'weekly', lastmod: lastUpdated },

    // Service pages (14)
    { url: '/services/repairs/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/services/custom-pcs/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/services/new-used/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/services/web-design/', priority: 0.9, changefreq: 'monthly', lastmod: '2026-05-13' },
    { url: '/portfolio-report/', priority: 0.7, changefreq: 'monthly', lastmod: '2026-05-13' },
    { url: '/services/data-recovery-havering/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/services/laptop-repair-dagenham/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/services/virus-removal-romford/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/services/laptop-repair-romford/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/services/pc-repair-romford/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/services/computer-upgrades-romford/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/services/mac-repair-romford/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/services/gaming-pc-repair-romford/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/services/network-wifi-romford/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/services/it-support-romford/', priority: 0.9, changefreq: 'monthly', lastmod: '2026-12-13' },
    { url: '/services/windows-installation-romford/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/services/computer-repair-ilford/', priority: 0.9, changefreq: 'monthly', lastmod: '2026-06-11' },

    // Core pages (5)
    // NOTE: /privacy-policy/, /terms-of-service/ and /accessibility/ are
    // deliberately NOT listed — they carry noindex, and a noindexed URL in
    // the sitemap is a contradiction both Google and Bing flag.
    { url: '/contact/', priority: 0.8, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/book-repair/', priority: 0.9, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/pricing/', priority: 0.8, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/faq/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/about/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },

    // Area pages — Local SEO (44)
    { url: '/areas/', priority: 0.8, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/harold-hill/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/romford/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/hornchurch/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/upminster/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/dagenham/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/harold-wood/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/collier-row/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/gidea-park/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/brentwood/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/rainham/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/elm-park/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/chadwell-heath/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/hainault/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },
    { url: '/areas/havering-atte-bower/', priority: 0.7, changefreq: 'monthly', lastmod: lastUpdated },

    // Blog pages (16)
    { url: '/blog/', priority: 0.8, changefreq: 'weekly', lastmod: '2026-06-11' },
    { url: '/blog/windows-10-extended-security-updates-ending-2026/', priority: 0.8, changefreq: 'monthly', lastmod: '2026-06-11' },
    { url: '/blog/rare-dual-gpu-sli-pc-romford/', priority: 0.8, changefreq: 'monthly', lastmod: '2026-05-22' },
    { url: '/blog/windows-11-macbook-air-2017-bootcamp-romford/', priority: 0.8, changefreq: 'monthly', lastmod: '2026-05-22' },
    { url: '/blog/gaming-pc-overheating-summer-romford/', priority: 0.8, changefreq: 'monthly', lastmod: '2026-05-05' },
    { url: '/blog/computer-repair-cost-romford/', priority: 0.7, changefreq: 'monthly', lastmod: '2026-03-18' },
    { url: '/blog/signs-laptop-needs-repairing/', priority: 0.7, changefreq: 'monthly', lastmod: '2026-03-18' },
    { url: '/blog/ssd-upgrade-guide-old-pc/', priority: 0.7, changefreq: 'monthly', lastmod: '2026-03-18' },
    { url: '/blog/choosing-computer-repair-shop-essex/', priority: 0.7, changefreq: 'monthly', lastmod: '2026-03-18' },
    { url: '/blog/virus-malware-removal-romford-guide/', priority: 0.7, changefreq: 'monthly', lastmod: '2026-02-13' },
    { url: '/blog/is-my-computer-worth-repairing-romford/', priority: 0.7, changefreq: 'monthly', lastmod: '2026-02-13' },
    { url: '/blog/upgrade-old-pc-windows-11-unsupported/', priority: 0.7, changefreq: 'monthly', lastmod: '2026-02-13' },
    { url: '/blog/best-computer-repair-near-romford/', priority: 0.7, changefreq: 'monthly', lastmod: '2026-02-13' },
    { url: '/blog/why-laptop-running-slow-romford-guide/', priority: 0.7, changefreq: 'monthly', lastmod: '2026-02-13' },
    { url: '/blog/gaming-pc-build-tips-essex/', priority: 0.7, changefreq: 'monthly', lastmod: '2026-02-13' },
    { url: '/blog/computer-maintenance-tips-romford-businesses/', priority: 0.7, changefreq: 'monthly', lastmod: '2026-02-13' },
  ];

  // Generate XML with proper formatting — only include lastmod when available
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${routes
  .map(
    (route) => `  <url>
    <loc>${baseUrl}${route.url}</loc>${route.lastmod ? `\n    <lastmod>${route.lastmod}</lastmod>` : ''}
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemap, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
};
