/**** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
  generateRobotsTxt: true,
  exclude: [],
  changefreq: 'weekly',
  priority: 0.7,
  transform: async (config, path) => {
    return {
      loc: path,
      changefreq: config.changefreq,
      priority: path === '/' ? 1.0 : 0.7,
      alternateRefs: [
        { href: `${config.siteUrl}/ar`, hreflang: 'ar' },
        { href: `${config.siteUrl}/en`, hreflang: 'en' }
      ]
    };
  }
};
