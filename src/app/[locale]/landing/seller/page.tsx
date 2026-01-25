import { OrganizationJsonLd } from '@/components/seo/OrganizationJsonLd'
import SellerLanginPage from './_components/SellerLanginPage'
import { routing } from '@/i18n/routing'
import { altLang } from '@/lib/altLang'
import { getTranslations } from 'next-intl/server'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'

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
            languages: altLang('/landing/seller'),
        },
    }
}

export default async function LandingPage() {
    const t = await getTranslations()
    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    { name: t('home-title'), path: '/' },
                    { name: t('start-selling'), path: '/landing/seller' },
                ]}
            />
            <OrganizationJsonLd />
            <SellerLanginPage />
        </>
    )
}
