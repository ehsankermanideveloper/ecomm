import SellerLanginPage from './_components/SellerLanginPage'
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
    const canonical = isDefaultLocale
        ? '/landing/seller'
        : `/${locale}/landing/seller`

    return {
        title: t('page-title-start-selling'),
        alternates: {
            canonical,
            languages: {
                fa: `${SITE_ORIGIN}/landing/seller`,
                'fa-AF': `${SITE_ORIGIN}/landing/seller`,
                ps: `${SITE_ORIGIN}/ps/landing/seller`,
                'ps-AF': `${SITE_ORIGIN}/ps/landing/seller`,
                en: `${SITE_ORIGIN}/en/landing/seller`,
                'en-AF': `${SITE_ORIGIN}/en/landing/seller`,
                'x-default': `${SITE_ORIGIN}/landing/seller`,
            },
        },
    }
}

export default function LandingPage() {
    return <SellerLanginPage />
}
