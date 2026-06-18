import { withSentryConfig } from '@sentry/nextjs'
import createNextIntlPlugin from 'next-intl/plugin'
import withPWA from 'next-pwa'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const withNextIntl = createNextIntlPlugin()
const withPWAConfig = withPWA({
    dest: 'public',
    disable: false,
    register: true,
    skipWaiting: true,
    // Allow larger chunks (e.g. source maps) to be precached
    maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
})

const sites = process.env.NEXT_PUBLIC_CONFIG_IMAGE_URL
const domains = sites ? sites.split(',') : []

/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'standalone',
    // Use a shared (Redis-backed) incremental cache so on-demand revalidation
    // propagates across all cluster workers and replicas. `cacheMaxMemorySize: 0`
    // disables Next's built-in in-memory cache; the handler's LRU replaces it.
    cacheHandler: path.join(__dirname, 'cache-handler.mjs'),
    cacheMaxMemorySize: 0,
    webpack: (config) => {
        config.module.rules.unshift({
            test: /\.(woff2?|ttf|otf|eot)$/i,
            type: 'asset/resource',
        })
        return config
    },
    images: {
        formats: ['image/webp', 'image/avif'],
        // unoptimized: true,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'placehold.co',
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
                hostname: 'api.4sough.info',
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
                protocol: 'https',
                hostname: 'api.bsla.shop',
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
                protocol: 'https',
                hostname: 'stage-4sough-api.liara.run',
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
        ],
    },
}

const withPlugins = withNextIntl(withPWAConfig(nextConfig))

export default withSentryConfig(
    withPlugins,
    {
        org: 'sentry',
        project: 'frontend-4sough-store',
        url: 'https://log.bsla.dev',
        silent: !process.env.CI,
        authToken: process.env.SENTRY_AUTH_TOKEN,
        telemetry: false,
    },
    {
        hideSourceMaps: true,
        disableLogger: true,
    }
)
