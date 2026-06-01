import { Children } from '@/_types'
import Breadcrumb from '@/components/breadcrumb'
import ContainerPrimary from '@/components/containers/primary'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { OrganizationJsonLd } from '@/components/seo/OrganizationJsonLd'
import { Locale } from '@/i18n/routing'
import { altLang } from '@/lib/altLang'
import { getPathname } from '@/navigation'
import { getTranslations } from 'next-intl/server'
import { storeAbout } from '../_api'
import Header from '../_components/Header'

// export async function generateMetadata({
//     params: { locale, storeSlug },
// }: {
//     params: { locale: Locale; storeSlug: string }
// }) {
//     const { result: about } = await storeAbout(storeSlug)
//     const city = about?.address?.city?.name ?? 'افغانستان'
//     const storeName = about?.name ?? storeSlug

//     const isProduction = process.env.NEXT_PUBLIC_ENV === 'production'
//     const t = await getTranslations({ locale })
//     const SITE_ORIGIN = 'https://4sough.com'
//     const basePath = locale === 'fa-AF' ? '' : `/${locale}`
//     const canonicalUrl = `${SITE_ORIGIN}${basePath}/store/${storeSlug}`

//     const title = t('store-meta-title', { storeName, city })
//     const description = t('store-meta-description', { storeName, city })

//     return {
//         title,
//         description,
//         generator: 'Next.js',
//         manifest: '/manifest.json',
//         keywords: ['4Sough', 'Online Commerce'],
//         metadataBase: new URL(SITE_ORIGIN),
//         other: {},
//         verification: {
//             google: 'fUVEwS54JeEVS2PxIjENT1xi6cRXvPsPO5SwDtVKsjg',
//         },
//         icons: [
//             {
//                 rel: 'apple-touch-icon',
//                 sizes: '180x180',
//                 url: '/apple-touch-icon.png',
//             },
//             {
//                 rel: 'icon',
//                 url: '/favicon.svg',
//                 sizes: '32x32',
//                 type: 'image/x-icon',
//             },
//         ],
//         alternates: {
//             canonical: canonicalUrl,
//             languages: altLang(),
//         },
//         robots: {
//             index: isProduction,
//             follow: isProduction,
//         },
//         openGraph: {
//             type: 'website',
//             locale: locale,
//             url: canonicalUrl,
//             siteName: t('websiteName'),
//             title,
//             description,
//             images: [
//                 {
//                     url: '/logo.svg',
//                     width: 1024,
//                     height: 331,
//                     alt: title,
//                 },
//             ],
//         },
//         twitter: {
//             card: 'summary_large_image',
//             title,
//             description,
//             images: [
//                 {
//                     url: '/logo.svg',
//                     width: 1024,
//                     height: 331,
//                     alt: title,
//                 },
//             ],
//         },
//     }
// }

interface StoreLayoutProps extends Children {
    params: { locale: Locale; storeSlug: string }
}

export default async function layout({ children, params }: StoreLayoutProps) {
    const { storeSlug, locale } = params
    const t = await getTranslations()
    const { result: about } = await storeAbout({ locale, storeSlug })

    const canonical = getPathname({
        locale,
        href: { pathname: '/store/[storeSlug]', params: { storeSlug } },
    })

    const storeName = about?.name ?? storeSlug

    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    { name: t('home'), path: '/' },
                    { name: storeName, path: canonical },
                ]}
            />
            <ContainerPrimary className="space-y-4 py-8 lg:space-y-8">
                <Breadcrumb data={[{ title: about?.name ?? '', href: '/' }]} />
                <Header data={about} />
                {children}
            </ContainerPrimary>
            <OrganizationJsonLd />
        </>
    )
}
