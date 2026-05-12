import { Children } from '@/_types'
import { Locale } from '@/i18n/routing'
import { altLang } from '@/lib/altLang'
import { getTranslations } from 'next-intl/server'
import React from 'react'
import { translate } from './_constance/translate'

type Props = {
    params: { locale: Locale }
} & Children

export async function generateMetadata({
    params: { locale },
}: Omit<Props, 'children'>) {
    const isProduction = process.env.NEXT_PUBLIC_ENV === 'production'
    const t = await getTranslations({ locale })
    const t2 = translate[locale]
    const SITE_ORIGIN = 'https://4sough.com'
    const basePath =
        locale === 'fa-AF' ? '/eid-al-adha' : `/${locale}/eid-al-adha`
    const canonicalUrl = `${SITE_ORIGIN}${basePath}`

    const title = t2.title
    const description = t2.description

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

export default function layout({ children }: Children) {
    return children
}
