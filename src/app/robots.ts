export default function robots() {
  return {
    rules: {
      userAgent: '*',
      disallow: '/',
    },
    sitemap: null, // optional, hides sitemap reference
  };
}