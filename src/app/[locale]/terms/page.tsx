import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { OrganizationJsonLd } from '@/components/seo/OrganizationJsonLd'
import TermsAndConditions from '@/components/termsAndConditions'
import { routing } from '@/i18n/routing'
import { altLang } from '@/lib/altLang'
import { getTranslations } from 'next-intl/server'
import React from 'react'

export async function generateMetadata({
    params: { locale },
}: {
    params: { locale: string }
}) {
    const t = await getTranslations({ locale })
    const isDefaultLocale = locale === routing.defaultLocale
    const canonical = isDefaultLocale ? '/terms' : `/${locale}/terms`

    return {
        title: t('page-title-terms-&-conditions'),
        alternates: {
            canonical,
            languages: altLang(`/terms`),
        },
    }
}

export default async function page() {
    const t = await getTranslations()
    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    { name: t('home-title'), path: '/' },
                    {
                        name: t('page-title-terms-&-conditions'),
                        path: '/terms',
                    },
                ]}
            />
            <OrganizationJsonLd />
            <TermsAndConditions />
        </>
    )
}
