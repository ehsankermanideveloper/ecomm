import FAQ from '@/components/faq'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { OrganizationJsonLd } from '@/components/seo/OrganizationJsonLd'
import { LocaleCode } from '@/hooks/useLocale'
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
    const canonical = isDefaultLocale ? '/faq' : `/${locale}/faq`

    return {
        title: t('page-title-faq'),
        alternates: {
            canonical,
            languages: altLang('/faq'),
        },
    }
}

export default async function page({
    params: { locale },
}: {
    params: { locale: LocaleCode }
}) {
    const t = await getTranslations()
    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    { name: t('home-title'), path: '/' },
                    { name: t('FAQ'), path: '/faq' },
                ]}
            />
            <OrganizationJsonLd />
            <FAQ locale={locale} />
        </>
    )
}
