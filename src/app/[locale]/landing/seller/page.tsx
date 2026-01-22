import SellerLanginPage from './_components/SellerLanginPage'
import { routing } from '@/i18n/routing'
import { altLang } from '@/lib/altLang'
import { getTranslations } from 'next-intl/server'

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
            languages:altLang('/landing/seller') 
        },
    }
}

export default function LandingPage() {
    return <SellerLanginPage />
}
