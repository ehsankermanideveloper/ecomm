import Policy from '@/components/policy'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { OrganizationJsonLd } from '@/components/seo/OrganizationJsonLd'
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
    const canonical = isDefaultLocale ? '/policy' : `/${locale}/policy`

    return {
        title: t('page-title-privacy-policy'),
        alternates: {
            canonical,
            languages: altLang('/policy'),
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
                    { name: t('page-title-privacy-policy'), path: '/policy' },
                ]}
            />
            <OrganizationJsonLd />
            <Policy />
        </>
    )
}
