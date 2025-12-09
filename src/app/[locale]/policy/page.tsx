import Policy from '@/components/policy'
import { routing } from '@/i18n/routing'
import { getTranslations } from 'next-intl/server'

const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://4sough.com'

export async function generateMetadata({
    params: { locale },
}: {
    params: { locale: string }
}) {
    const t = await getTranslations({ locale })
    const isDefaultLocale = locale === routing.defaultLocale
    const canonical = isDefaultLocale ? '/policy' : `/${locale}/policy`

    return {
        title: t('page-title-privacy-policy'),
        alternates: {
            canonical,
            languages: {
                fa: `${SITE_ORIGIN}/policy`,
                'fa-AF': `${SITE_ORIGIN}/policy`,
                ps: `${SITE_ORIGIN}/ps/policy`,
                'ps-AF': `${SITE_ORIGIN}/ps/policy`,
                en: `${SITE_ORIGIN}/en/policy`,
                'en-AF': `${SITE_ORIGIN}/en/policy`,
                'x-default': `${SITE_ORIGIN}/policy`,
            },
        },
    }
}

export default function page() {
    return <Policy />
}
