import dynamic from 'next/dynamic'

import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import { routing } from '@/i18n/routing'

const apiBase = process.env.NEXT_PUBLIC_API_URL

// async function getProductData({
//     slug,
//     locale,
// }: {
//     slug: string
//     locale: string
// }): Promise<Response<ResultPLP>> {
//     const headers = new Headers()

//     headers.set('Accept-Language', locale)

//     const res = await fetch(
//         `${apiBase}/market/by-category/${slug}?size=${1}&offset=${1}`,
//         {
//             headers,
//             next: { revalidate: 60 * 10 },
//         }
//     )

//     return res.json()
// }

export async function generateMetadata({
    params,
}: {
    params: { slug: string; locale: string }
}) {
    const { slug, locale } = params

    // Canonical
    const isDefaultLocale = locale === routing.defaultLocale
    const canonical = isDefaultLocale
        ? `/search/${slug}`
        : `/${locale}/search/${slug}`
    const readableSlug = decodeURIComponent(slug)

    // const product = await getProductData({
    //     slug: params.slug,
    //     locale: params?.locale,
    // })

    // if (!product?.result) {
    //     return {
    //         title: 'category Not Found',
    //         description: 'The requested category does not exist.',
    //         alternates: {
    //             canonical,
    //         },
    //     }
    // }

    return {
        title: readableSlug,
        description: readableSlug,
        alternates: {
            canonical,
        },
    }
}

export default function Page() {
    const ProductListPage = dynamic(
        () => import('@/components/productList/ProductListPage')
    )
    return <ProductListPage />
}
