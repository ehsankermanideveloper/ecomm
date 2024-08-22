// eslint-disable-next-line import/no-unresolved
import createNextIntlPlugin from 'next-intl/plugin'
import withPWA from 'next-pwa'

const withNextIntl = createNextIntlPlugin()
const withPWAConfig = withPWA({
    dest: 'public',
    disable: false,
    register: true,
    skipWaiting: true,
})

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                hostname: 'ecomm-api.liara.run',
            },
            {
                hostname: 'example.com',
            },
            {
                hostname: 'www.pngmart.com',
            },
        ],
    },
}

export default withNextIntl(withPWAConfig(nextConfig))
