import { getPathname } from '@/navigation'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { SupportResult } from '@/queries/settings/useSupport'
import { Response } from '@/queries/types'
import { getLocale, getTranslations } from 'next-intl/server'
import type { Organization, WithContext } from 'schema-dts'

export async function OrganizationJsonLd() {
    const locale = await getLocale()
    const t = await getTranslations({ locale })

    const root = getPathname({ locale, href: '/' }).replace(/\/+$/, '')

    const baseUrl = 'https://4sough.com' + root

    const name = { 'fa-AF': 'چهارسوق', ps: 'چهارسوق', en: '4sough' }[locale]

    const availableLanguage = { 'fa-AF': 'fa-AF', ps: 'ps-AF', en: 'en-AF' }[
        locale
    ]

    const supportData: Response<SupportResult> = await fetchWithAuth(
        '/v1/settings/support'
    ).then((r) => r.json())

    const description = {
        'fa-AF':
            'خرید آنلاین در افغانستان با بهترین قیمت از چهارسوق. همین‌حالا کالای مدنظرتان را با پرداخت و تحویل درب منزل سفارش دهید.',
        ps: 'په افغانستان کې له څلور سوق څخه په غوره بیو آنلاین پېرود وکړئ. همدا اوس خپل خوښ محصول د کور تر دروازې د تادیې او سپارلو سره فرمایش کړئ.',
        en: 'Online shopping in Afghanistan at the best prices from Chaharsouq. Order your desired products now with doorstep payment and delivery.',
    }[locale]

    const jsonLd: WithContext<Organization> = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name,
        alternateName: '4sough',
        url: baseUrl,
        logo: `${baseUrl}/_next/static/media/logo.dcc81f2a.svg`,
        description,
        address: {
            '@type': 'PostalAddress',
            streetAddress: supportData?.result?.address,
            addressLocality: 'هرات',
            addressRegion: 'هرات',
            postalCode: '1455743586',
            addressCountry: 'AF',
        },
        contactPoint: {
            '@type': 'ContactPoint',
            telephone: supportData?.result?.phone,
            contactType: 'customer service',
            areaServed: 'AF',
            availableLanguage,
        },
        sameAs: [
            'https://www.instagram.com/4soughmarketplace/',
            'https://www.facebook.com/4SoughMarketplace/',
            'https://www.aparat.com/4SoughMarketplace',
            'https://www.youtube.com/@4SoughMarketplace',
            'https://t.me/charsough4',
            'https://whatsapp.com/channel/0029VbBYDYnIiRopizcq011n',
        ],
        // sameAs: supportData.result?.social?.map((s) => s.link) ,
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(jsonLd),
            }}
        />
    )
}
