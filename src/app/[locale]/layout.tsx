import { Children } from '@/_types'

import FooterContent from '@/components/footer/content/FooterContent'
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
import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'
import { DM_Sans, Vazirmatn, Yekan } from '../fonts'
import Script from 'next/script'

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
    const SITE_ORIGIN =
        process.env.NEXT_PUBLIC_SITE_ORIGIN || 'https://4sough.com'

    return {
        title: t('websiteName'),
        description: '4Sough - Online Commerce',
        generator: 'Next.js',
        manifest: '/manifest.json',
        keywords: ['4Sough'],
        icons: [
            { rel: 'apple-touch-icon', url: '/icons/logo-144x144.png' },
            {
                rel: 'icon',
                url: '/favicon.svg',
                sizes: '32x32',
                type: 'image/x-icon',
            },
        ],
        metadataBase: new URL(SITE_ORIGIN),
        alternates: {
            canonical: './',
        },
    }
}

export default async function LocaleLayout({
    children,
    params: { locale },
}: Props) {
    // Ensure that the incoming `locale` is valid
    if (!routing.locales.includes(locale as any)) {
        notFound()
    }

    // Enable static rendering
    setRequestLocale(locale)

    // Providing all messages to the client
    // side is the easiest way to get started
    const messages = await getMessages()
    const AppProviders = dynamic(() => import('@/appProviders'))
    const MainLayout = dynamic(() => import('@/components/layout/mainLayout'))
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

                    <Script id="google-analytics" strategy="afterInteractive">
                        {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', ${process.env.NEXT_PUBLIC_ANALYTICS_ID});
                    `}
                    </Script>
                </>
            )}

            <body className={'flex h-full flex-col'}>
                <NextIntlClientProvider messages={messages}>
                    <AppProviders>
                        <MainLayout>
                            <SpinnerMainPage />
                            <ShowModalWithRedux />
                            {children}
                        </MainLayout>
                        <div className="hidden lg:block">
                            <FooterContent
                                params={Promise.resolve({ locale })}
                            />
                            <CopyRight />
                        </div>
                    </AppProviders>
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
