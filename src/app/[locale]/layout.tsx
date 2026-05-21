import { Children } from '@/_types'
import { Suspense } from 'react'
import Providers from '@/appProviders/Providers'
import CopyRight from '@/components/footer/copyRight'
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google'
import RouteTransitionLoading from '@/components/loading/RouteTransitionLoading'
import SpinnerMainPage from '@/components/loading/SpinnerMainPage'
import AddToCartSuccessModalHost from '@/components/checkout/addTocartModal/AddToCartSuccessModalHost'
import ShowModalWithRedux from '@/components/ShowModalWithRedux/ShowModalWithRedux'

import { Locale, routing } from '@/i18n/routing'
import { Viewport } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import {
    getMessages,
    getTranslations,
    setRequestLocale,
} from 'next-intl/server'

import MainLayout from '@/components/layout/mainLayout'
import CreateTicketWithRedux from '@/components/ticketing/components/CreateTicketWithRedux'
import { altLang } from '@/lib/altLang'
import { getCategoryTree } from '@/queries/categories/useMegaCategories'
import { notFound } from 'next/navigation'
import { DM_Sans, Vazirmatn, Yekan, YekanEnNum } from '../fonts'

type Props = {
    params: { locale: Locale }
} & Children

// Avoid static generation at build time so build does not depend on API availability
export const dynamic = 'force-dynamic'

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

    const title = t('title-site')
    const description = t('description-site')

    return {
        title,
        description,
        generator: 'Next.js',
        manifest: '/manifest.json',
        keywords: ['4Sough', 'Online Commerce'],
        metadataBase: new URL(SITE_ORIGIN),
        other: {},
        verification: {
            google: 'fUVEwS54JeEVS2PxIjENT1xi6cRXvPsPO5SwDtVKsjg',
        },
        icons: [
            {
                rel: 'apple-touch-icon',
                sizes: '180x180',
                url: '/apple-touch-icon.png',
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
            languages: altLang(),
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
                    url: '/logo.svg',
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
                    url: '/logo.svg',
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
    let categoryTree: Awaited<ReturnType<typeof getCategoryTree>> = {
        success: false,
        result: [],
    }
    try {
        categoryTree = await getCategoryTree()
    } catch {
        // API may be unavailable at build time; use empty tree
    }

    const isRTL = ['fa-AF', 'fa', 'ps'].includes(locale)
    return (
        <html
            lang={locale}
            dir={isRTL ? 'rtl' : 'ltr'}
            className={` ${DM_Sans.variable} ${Yekan.variable} ${Vazirmatn.variable} ${YekanEnNum.variable} font-`}
        >
            <body style={{ position: 'relative' }}>
                {process.env.NEXT_PUBLIC_TAGMANAGER_ID && (
                    <GoogleTagManager
                        gtmId={process.env.NEXT_PUBLIC_TAGMANAGER_ID}
                    />
                )}

                {process.env.NEXT_PUBLIC_ANALYTICS_ID && (
                    <GoogleAnalytics
                        gaId={process.env.NEXT_PUBLIC_ANALYTICS_ID}
                    />
                )}

                <NextIntlClientProvider messages={messages}>
                    <Providers>
                        <MainLayout
                            categoryTree={categoryTree?.result ?? []}
                            locale={locale}
                        >
                            <CreateTicketWithRedux />
                            <Suspense fallback={null}>
                                <RouteTransitionLoading />
                            </Suspense>
                            <SpinnerMainPage />
                            <ShowModalWithRedux />
                            <AddToCartSuccessModalHost />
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
