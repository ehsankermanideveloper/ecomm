import FAQ from '@/components/faq'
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
            languages:altLang('/faq'),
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
