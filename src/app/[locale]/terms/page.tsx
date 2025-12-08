import TermsAndConditions from '@/components/termsAndConditions'
import { routing } from '@/i18n/routing'
import { getTranslations } from 'next-intl/server'
import React from 'react'

const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://4sough.com'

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
            languages: {
                fa: `${SITE_ORIGIN}/terms`,
                'fa-AF': `${SITE_ORIGIN}/terms`,
                ps: `${SITE_ORIGIN}/ps/terms`,
                'ps-AF': `${SITE_ORIGIN}/ps/terms`,
                en: `${SITE_ORIGIN}/en/terms`,
                'en-AF': `${SITE_ORIGIN}/en/terms`,
                'x-default': `${SITE_ORIGIN}/terms`,
            },
        },
    }
}

export default function page() {
    return <TermsAndConditions />
}
