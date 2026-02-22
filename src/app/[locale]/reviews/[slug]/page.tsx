import dynamic from 'next/dynamic'
import { LocaleCode } from '@/hooks/useLocale'
import { routing } from '@/i18n/routing'
import { getTranslations } from 'next-intl/server'
import { altLang } from '@/lib/altLang'

export async function generateMetadata({
    params: { locale, slug },
}: {
    params: { locale: string; slug: string }
}) {
    const t = await getTranslations({ locale })
    const isDefaultLocale = locale === routing.defaultLocale
    const canonical = isDefaultLocale
        ? `/reviews/${slug}`
        : `/${locale}/reviews/${slug}`

    return {
        alternates: {
            canonical,
            languages:altLang(`/reviews/${slug}`)
        },
    }
}

export default async function ReviewsPage({
    params,
}: {
    params: { locale: LocaleCode; slug: string }
}) {
    const { slug } = params

    const ReviewPageComponent = dynamic(() => import('./ReviewPageComponent'))
    return <ReviewPageComponent slug={slug} />
}
