const fs = require('fs');
const path = require('path');

const sitemapTemplate = (urls) => {
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap-image/1.1">
${urls.map((url) => `
  <url>
    <loc>${url}</loc>
  </url>`).join('')}
</urlset>
`;
};

const generateSitemap = () => {
    const urls = [
        '/',
        '/website-development',
        '/social-media-marketing',
        '/search-engine-optimization',
        '/pay-per-click',
        '/e-Commerce-website-development',
        '/hosting-services',
        '/custom-software-development',
        '/graphics-designing-services',
        '/privacy-policy',
        '/php-development',
        '/wordpress-website-development',
        '/content-writing',
        '/managed-cloud-services',
        '/website-maintenance-services',
        '/web-applications',
        '/informatica',
        '/logo-designing-services',
        '/clientele',
        '/icc',
        '/cyber-secuirity',
        '/achievements',
        '/our-process',
        '/csr-at-shadow',
        '/life-at-shadow',
        '/awards',
        '/testimonial',
        '/case-study',
        '/engagement-models',
        '/career',
        '/thank-you',
        '/case-study-vital-uk',
        '/case-study-stteresa',
        '/case-study-sara-consultancy',
        '/case-study-ashoka-institute',
        '/case-study-allwayslogistics',
        '/case-study-davidthetreeguy',
        '/case-study-ssrstudio',
        '/case-study-roadload',
        '/case-study-meridianivf',
        '/case-study-tatvabirresort',
        '/case-study-mydentalkraft',
        '/case-study-shrimahalaxmiassociates',
        '/case-study-ozoneayurvedics',
        '/case-study-santoshacademia',
        '/case-study-nailrituals',
        '/case-study-olivastu',
        '/case-study-massistcrm',
        '/case-study-engraverssign',
        '/case-study-jindaltiles',
        '/case-study-advanced-amorphous',
        '/case-study-trishul',
        '/case-study-300-experts',
        '/case-study-geetanjali-dentals',
        '/case-study-sg-public-school',
        '/case-study-symmetry-dentals',
        '/case-study-microtek-group',
        '/case-study-vital-india',
        '/case-study-glow-skin-dental',
        '/case-study-greenvent',
        '/case-study-esheesh',
        '/case-study-ivorycounty',
        '/case-study-worldofvedam',
        '/case-study-ausunflower',
        '/case-study-omsaidriving',
        '/case-study-gctc',
        '/case-study-dipm-council',
        '/case-study-cenjows',
        '/case-study-andosa',
        '/case-study-imr-media',
        '/case-study-hqids',
        '/bank',
        '/about-us',
        '/blog',
        '/blog-details',
        '/contact-us',
        '/terms-and-conditions',
        '/terms-of-services',
        '/seo-services-company-noida',
        '/web-development-services-delhi',
        '/website-development-company-noida',
        '/digital-marketing-company-noida',
        '/digital-marketing-agency-delhi',
        '/seo-services-delhi',
        '/website-development-company-india',
        '/digital-marketing-agency-India',
        '/local-seo-services',
        '/digital-marketing-partnership-program',
    ];

    const sitemap = sitemapTemplate(urls);
    fs.writeFileSync(path.resolve(__dirname, 'public/sitemap.xml'), sitemap);
    console.log('Sitemap generated: public/sitemap.xml');
};

generateSitemap();