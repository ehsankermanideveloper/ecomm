import { withSentryConfig } from '@sentry/nextjs'
import createNextIntlPlugin from 'next-intl/plugin'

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
    images: {
        remotePatterns: [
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
                protocol: 'https',
                hostname: 'stage-4sough-api.liara.run',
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
                hostname: 'as2.ftcdn.net',
                port: '',
                pathname: '/**',
            },
        ],
    }
}

export default withSentryConfig(withNextIntl(nextConfig), {
    // For all available options, see:
    // https://www.npmjs.com/package/@sentry/webpack-plugin#options

    org: 'sentry',

    project: '4sough-store',
    sentryUrl: 'https://sentry.baroholdinghub.com/',

    // Only print logs for uploading source maps in CI
    silent: !process.env.CI,

    // For all available options, see:
    // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

    // Upload a larger set of source maps for prettier stack traces (increases build time)
    widenClientFileUpload: true,

    // Route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
    // This can increase your server load as well as your hosting bill.
    // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
    // side errors will fail.
    tunnelRoute: '/monitoring',

    webpack: {
        // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
        // See the following for more information:
        // https://docs.sentry.io/product/crons/
        // https://vercel.com/docs/cron-jobs
        automaticVercelMonitors: true,

        // Tree-shaking options for reducing bundle size
        treeshake: {
            // Automatically tree-shake Sentry logger statements to reduce bundle size
            removeDebugLogging: true,
        },
    },
})
