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
    output: 'standalone',
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'lian.storage.c2.liara.space',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'api.4sough.shop',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'api-dev.bsla.shop',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'stage-4sough-core.liara.run',
                port: '',
                pathname: '/**',
            },
            {
                hostname: 'stage-4sough-core.liara.run',
                protocol: 'https',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'api-prod.liara.run',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'api.bsla.shop',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'www.pngmart.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'api.4sough.xyz',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'ecomm-api.liara.run',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'maps.googleapis.com',
                port: '',
            },
            {
                protocol: 'https',
                hostname: 'api.4sough.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'http',
                hostname: 'ao08kc08k8k0ss4o08ckgoog.65.108.240.159.sslip.io/',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'http',
                hostname: 'yssokogkk0c8oswo44k8080c.65.108.240.159.sslip.io',
                port: '',
                pathname: '/**',
            },
            {
                hostname: '192.168.2.47',
                port: '8080',
                protocol: 'http',
                pathname: '/**',
            },
        ],
    },
}

export default withNextIntl(withPWAConfig(nextConfig))
