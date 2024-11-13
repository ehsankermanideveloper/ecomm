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

const sites = process.env.NEXT_PUBLIC_CONFIG_IMAGE_URL
const domains = sites ? sites.split(',') : []

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: { domains },
}

export default withNextIntl(withPWAConfig(nextConfig))
