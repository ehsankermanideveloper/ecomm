import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { SupportResult } from '@/queries/settings/useSupport'
import { Response } from '@/queries/types'
import { getLocale, getTranslations } from 'next-intl/server'
import type {
    Organization,
    WithContext
} from 'schema-dts'

const baseUrl = 'https://4sough.com'

export async function OrganizationJsonLd() {
    const locale = await getLocale()
    const t = await getTranslations({ locale })

    const supportData: Response<SupportResult> = await fetchWithAuth(
        '/v1/settings/support'
    ).then((r) => r.json())

    const jsonLd: WithContext<Organization> = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: (supportData.result?.name?.[
            locale as keyof typeof supportData.result.name
        ] || t('websiteName')) as string,
        alternateName: '4sough',
        url: baseUrl,
        logo: `${baseUrl}/_next/static/media/logo.dcc81f2a.svg`,
        description: t('home-title') + '. ' + t('welcome-description'),
        address: {
            '@type': 'PostalAddress',
            streetAddress: supportData?.result?.address ?? t('address'),
            addressLocality: t('city'),
            addressRegion: t('province'),
            postalCode: '1455743586',
            addressCountry: 'AF',
        },
        contactPoint: {
            '@type': 'ContactPoint',
            telephone: supportData?.result?.phone,
            contactType: 'customer service',
            areaServed: 'AF',
            availableLanguage: locale,
        },
        sameAs: supportData.result?.social?.map((s) => s.link) || [
            'https://www.instagram.com/4soughmarketplace/',
            'https://www.facebook.com/4SoughMarketplace/',
            'https://www.aparat.com/4SoughMarketplace',
            'https://www.youtube.com/@4SoughMarketplace',
            'https://t.me/charsough4',
            'https://whatsapp.com/channel/0029VbBYDYnIiRopizcq011n',
        ],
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
