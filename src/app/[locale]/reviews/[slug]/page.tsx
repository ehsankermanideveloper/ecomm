import dynamic from 'next/dynamic'
import { LocaleCode } from '@/hooks/useLocale'
import { routing } from '@/i18n/routing'
import { getTranslations } from 'next-intl/server'

const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://4sough.com'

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
            languages: {
                fa: `${SITE_ORIGIN}/reviews/${slug}`,
                'fa-AF': `${SITE_ORIGIN}/reviews/${slug}`,
                ps: `${SITE_ORIGIN}/ps/reviews/${slug}`,
                'ps-AF': `${SITE_ORIGIN}/ps/reviews/${slug}`,
                en: `${SITE_ORIGIN}/en/reviews/${slug}`,
                'en-AF': `${SITE_ORIGIN}/en/reviews/${slug}`,
                'x-default': `${SITE_ORIGIN}/reviews/${slug}`,
            },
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
