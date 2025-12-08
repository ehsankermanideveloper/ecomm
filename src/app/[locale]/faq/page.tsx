import FAQ from '@/components/faq'
import { LocaleCode } from '@/hooks/useLocale'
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
    const canonical = isDefaultLocale ? '/faq' : `/${locale}/faq`

    return {
        title: t('page-title-faq'),
        alternates: {
            canonical,
            languages: {
                fa: `${SITE_ORIGIN}/faq`,
                'fa-AF': `${SITE_ORIGIN}/faq`,
                ps: `${SITE_ORIGIN}/ps/faq`,
                'ps-AF': `${SITE_ORIGIN}/ps/faq`,
                en: `${SITE_ORIGIN}/en/faq`,
                'en-AF': `${SITE_ORIGIN}/en/faq`,
                'x-default': `${SITE_ORIGIN}/faq`,
            },
        },
    }
}

export default function page({
    params: { locale },
}: {
    params: { locale: LocaleCode }
}) {
    return <FAQ locale={locale} />
}
