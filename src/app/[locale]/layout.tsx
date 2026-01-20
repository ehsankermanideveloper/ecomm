import { Children } from '@/_types'

import Providers from '@/appProviders/Providers'
import CopyRight from '@/components/footer/copyRight'

import SpinnerMainPage from '@/components/loading/SpinnerMainPage'
import ShowModalWithRedux from '@/components/ShowModalWithRedux/ShowModalWithRedux'

import { Locale, routing } from '@/i18n/routing'
import { Viewport } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import {
    getMessages,
    getTranslations,
    setRequestLocale,
} from 'next-intl/server'

import { notFound } from 'next/navigation'
import Script from 'next/script'
import { DM_Sans, Vazirmatn, Yekan } from '../fonts'
import MainLayout from '@/components/layout/mainLayout'
import CreateTicketWithRedux from '@/components/ticketing/components/CreateTicketWithRedux'
import { getCategoryTree } from '@/queries/categories/useMegaCategories'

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
    const isProduction = process.env.NEXT_PUBLIC_ENV === 'production'
    const t = await getTranslations({ locale })
    const SITE_ORIGIN = 'https://4sough.com'
    const basePath = locale === 'fa-AF' ? '' : `/${locale}`
    const canonicalUrl = `${SITE_ORIGIN}${basePath}`

    const title = 'فروشگاه چهارسوق | خرید آنلاین در افغانستان + پرداخت درب منزل'
    const description =
        'خرید آنلاین در افغانستان با بهترین قیمت از چهارسوق. همین‌حالا کالای مدنظرتان را با پرداخت و تحویل درب منزل سفارش دهید.'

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
                fa: `${SITE_ORIGIN}`,
                'fa-AF': `${SITE_ORIGIN}`,
                ps: `${SITE_ORIGIN}/ps`,
                'ps-AF': `${SITE_ORIGIN}/ps`,
                en: `${SITE_ORIGIN}/en`,
                'en-AF': `${SITE_ORIGIN}/en`,
                'x-default': `${SITE_ORIGIN}`,
            },
        },
        robots: {
            index: isProduction,
            follow: isProduction,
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
    const categoryTree = await getCategoryTree()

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

            <body style={{ position: 'relative' }}>
                <NextIntlClientProvider messages={messages}>
                    <Providers>
                        <MainLayout
                            categoryTree={categoryTree?.result ?? []}
                            locale={locale}
                        >
                            <CreateTicketWithRedux />
                            <SpinnerMainPage />
                            <ShowModalWithRedux />
                            {children}
                        </MainLayout>
                        <div className="hidden lg:block">
                            <CopyRight />
                        </div>
                    </Providers>
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
