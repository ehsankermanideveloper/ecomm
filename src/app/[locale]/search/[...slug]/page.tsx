// import { routing } from '@/i18n/routing'
// import { ResultPLP } from '@/queries/productList/getProductList'
// import { Response } from '@/queries/types'
import dynamic from 'next/dynamic'

// const apiBase = process.env.NEXT_PUBLIC_API_URL

// export async function generateStaticParams() {
//     const res = await fetch(`${apiBase}/categories?offset=0&size=300`).then(
//         (r) => r.json()
//     )
//     const locales = routing?.locales

//     return res?.result?.map((product: { slug: string; productId: string }) =>
//         locales.map((locale) => ({
//             slug: [product.slug, product.productId],
//             locale,
//         }))
//     )
// }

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

// export async function generateMetadata({
//     params,
// }: {
//     params: { slug: string; locale: string }
// }) {
//     const product = await getProductData({
//         slug: params.slug,
//         locale: params?.locale,
//     })

//     if (!product?.result) {
//         return {
//             title: 'category Not Found',
//             description: 'The requested category does not exist.',
//         }
//     }

//     return {
//         title: `${product?.result?.category?.name} | 4sough`,
//         description:
//             product.result.category?.description ||
//             'Check out this category on My Store.',
//         openGraph: {
//             title: `${product.result.category?.name} | 4sough`,
//             description:
//                 product.result.category.description ||
//                 'Check out this category on My Store.',
//         },
//     }
// }

export default async function ProductListPage({
    params,
}: {
    params: { slug: string; locale: string }
}) {


    const ProductsList = dynamic(() => import('@/components/productList'))
    const Header = dynamic(() => import('@/components/headers/header'))
    const ContainerPrimary = dynamic(
        () => import('@/components/containers/primary')
    )

    return (
        <ContainerPrimary className="relative flex flex-col gap-8">
            <Header mobile />
            <ProductsList description="" title="" />
        </ContainerPrimary>
    )
}
