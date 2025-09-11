/** @type {import('next-sitemap').IConfig} */
const siteUrl = process.env.NEXT_PUBLIC_CLIENT_URL
const mode = process.env.NODE_ENV

module.exports = {
    siteUrl,
    generateRobotsTxt: mode === 'production',
    exclude: [
        '/en/checkout/*',
        '/fa-AF/checkout/*',
        '/ps/checkout/*',
        '/en/dashboard/*',
        '/fa-AF/dashboard/*',
        '/ps/dashboard/*',
        '/fa-AF/cart/*/',
        '/en/cart/*/',
        '/ps/cart/*/',
        '/fa-AF/cart/',
        '/en/cart/',
        '/ps/cart/',
    ],
}
