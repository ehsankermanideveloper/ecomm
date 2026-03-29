import { Locale, routing } from '@/i18n/routing'
import { altLang } from '@/lib/altLang'
import { getProductData } from '@/queries/product/getProductData'
import { getTranslations } from 'next-intl/server'
import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'

export async function generateMetadata({
    params: { locale, slug },
}: {
    params: { locale: Locale; slug: string }
}) {
    const t = await getTranslations({ locale })
    const isDefaultLocale = locale === routing.defaultLocale
    const canonical = isDefaultLocale
        ? `/reviews/${slug}`
        : `/${locale}/reviews/${slug}`

    return {
        alternates: {
            canonical,
            languages: altLang(`/reviews/${slug}`),
        },
    }
}

export default async function ReviewsPage({
    params,
}: {
    params: { locale: Locale; slug: string }
}) {
    const { slug, locale } = params
    const res = await getProductData({ slug, locale })
    if (!res?.result) {
        notFound()
    }

    const ReviewPageComponent = dynamic(() => import('./ReviewPageComponent'))
    return <ReviewPageComponent productSSR={res?.result} slug={slug} />
}
