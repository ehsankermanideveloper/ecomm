import { Children } from '@/_types'

const CopyRight = dynamic(() => import('@/components/footer/copyRight'), {
    ssr: false,
})
const SpinnerMainPage = dynamic(
    () => import('@/components/loading/SpinnerMainPage'),
    { ssr: false }
)
const ShowModalWithRedux = dynamic(
    () => import('@/components/ShowModalWithRedux/ShowModalWithRedux'),
    { ssr: false }
)
const MainLayout = dynamic(() => import('@/components/layout/mainLayout'), {
    ssr: false,
})
import { Locale, routing } from '@/i18n/routing'
import { Viewport } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import {
    getMessages,
    getTranslations,
    setRequestLocale,
} from 'next-intl/server'
import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'
import { DM_Sans, Vazirmatn, Yekan } from '../fonts'
import Script from 'next/script'
import ClientSideOnly from '@/components/ClientSideOnly'
import NoScriptLayout from '@/components/NoScriptLayout'

type Props = {
    params: { locale: Locale }
} & Children

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }))
}

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    colorScheme: 'light',
}

export async function generateMetadata({
    params: { locale },
}: Omit<Props, 'children'>) {
    const t = await getTranslations({ locale })
    const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://4sough.com'
    const basePath = locale === 'fa-AF' ? '' : `/${locale}`
    const canonicalUrl = `${SITE_ORIGIN}${basePath}`

    const title =
        'خرید آنلاین در افغانستان | فروشگاه چهار سوق با پرداخت درب منزل'
    const description =
        'فروشگاه اینترنتی چهار سوق، مرجع خرید آنلاین در افغانستان. انواع لوازم خانگی، پوشاک، مواد غذایی و الکترونیک با تحویل سریع و پرداخت در محل.برای خرید کلیک کنید.'

    return {
        title,
        description,
        generator: 'Next.js',
        manifest: '/manifest.json',
        keywords: ['4Sough', 'Online Commerce'],
        metadataBase: new URL(SITE_ORIGIN),
        verification: {
            google: 'fUVEwS54JeEVS2PxIjENT1xi6cRXvPsPO5SwDtVKsjg',
        },
        icons: [
            {
                rel: 'apple-touch-icon',
                sizes: '180x180',
                url: '/icons/apple-touch-icon.png',
            },
            {
                rel: 'icon',
                url: '/favicon.svg',
                sizes: '32x32',
                type: 'image/x-icon',
            },
        ],
        alternates: {
            canonical: canonicalUrl,
            languages: {
                fa: `${SITE_ORIGIN}/`,
                'fa-AF': `${SITE_ORIGIN}/`,
                ps: `${SITE_ORIGIN}/ps/`,
                'ps-AF': `${SITE_ORIGIN}/ps/`,
                en: `${SITE_ORIGIN}/en/`,
                'en-AF': `${SITE_ORIGIN}/en/`,
                'x-default': `${SITE_ORIGIN}/`,
            },
        },
        robots: {
            index: true,
            follow: true,
        },
        openGraph: {
            type: 'website',
            locale: locale,
            url: canonicalUrl,
            siteName: t('websiteName'),
            title,
            description,
            images: [
                {
                    url: '/logo.png',
                    width: 1024,
                    height: 331,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [
                {
                    url: '/logo.png',
                    width: 1024,
                    height: 331,
                    alt: title,
                },
            ],
        },
    }
}

export default async function LocaleLayout({
    children,
    params: { locale },
}: Props) {
    // Ensure that the incoming `locale` is valid
    if (!routing.locales.includes(locale as Locale)) {
        notFound()
    }

    // Enable static rendering
    setRequestLocale(locale)

    // Providing all messages to the client
    // side is the easiest way to get started
    const messages = await getMessages()
    const AppProviders = dynamic(() => import('@/appProviders'), { ssr: false })
    const MainLayout = dynamic(() => import('@/components/layout/mainLayout'), {
        ssr: false,
    })
    const isRTL = ['fa-AF', 'fa', 'ps'].includes(locale)
    return (
        <html
            lang={locale}
            dir={isRTL ? 'rtl' : 'ltr'}
            className={` ${DM_Sans.variable} ${Yekan.variable} ${Vazirmatn.variable}`}
        >
            {process.env.NEXT_PUBLIC_ANALYTICS_ID && (
                <>
                    <Script
                        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_ANALYTICS_ID}`}
                        strategy="afterInteractive"
                    />

                    <Script id="gtag-init" strategy="afterInteractive">
                        {`
                            window.dataLayer = window.dataLayer || [];
                            function gtag(){dataLayer.push(arguments);}
                            gtag('js', new Date());
                            var GA_ID = '${process.env.NEXT_PUBLIC_ANALYTICS_ID || ''}';
                            if (GA_ID) {
                            gtag('config', GA_ID, { page_path: window.location.pathname });
                            } else {
                            console.warn('NEXT_PUBLIC_ANALYTICS_ID is missing');
                            }
                        `}
                    </Script>
                </>
            )}

            <body className={'flex h-full flex-col'}>
                <NextIntlClientProvider messages={messages}>
                    <ClientSideOnly
                        fallback={<NoScriptLayout>{children}</NoScriptLayout>}
                    >
                        {children}
                    </ClientSideOnly>
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
