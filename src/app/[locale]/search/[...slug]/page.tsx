import ContainerPrimary from '@/components/containers/primary'

import ProductsList from '@/components/productList'
import dynamic from 'next/dynamic'
export const revalidate = 3600
import { Response } from '@/queries/types'
import { ResultPLP } from '@/queries/productList/getProductList'

const apiBase = process.env.NEXT_PUBLIC_API_URL

export async function generateStaticParams() {
    const res = await fetch(`${apiBase}/categories?offset=0&size=300`).then((r) => r.json())
    const locales = ['en', 'fa-AF', 'pa']

    return res?.result?.map((product: { slug: string; productId: string }) =>
        locales.map((locale) => ({
            slug: [product.slug, product.productId],
            locale,
        }))
    )
}

async function getProductData({
    slug,
    locale,
}: {
    slug: string
    locale: string
}): Promise<Response<ResultPLP>> {
    console.log({ slug, locale })
    const headers = new Headers()

    headers.set('Accept-Language', locale)

    const res = await fetch(`${apiBase}/market/by-category/${slug}`, {
        headers,
        next: { revalidate: 60 * 10 },
    })

    return res.json()
}

export async function generateMetadata({
    params,
}: {
    params: { slug: string; locale: string }
}) {
    const product = await getProductData({
        slug: params.slug,
        locale: params?.locale,
    })

    if (!product?.result) {
        return {
            title: 'category Not Found',
            description: 'The requested category does not exist.',
        }
    }

    return {
        title: `${product?.result?.category?.name} | 4sough`,
        description:
            product.result.category?.description ||
            'Check out this category on My Store.',
        openGraph: {
            title: `${product.result.category?.name} | 4sough`,
            description:
                product.result.category.description ||
                'Check out this category on My Store.',
        },
    }
}
interface CategoryPageProps {
    params: any
    searchParams: { [key: string]: string | undefined }
}

export default async function ProductListPage({
    params,
    searchParams,
}: CategoryPageProps) {
    const slug = params.slug[0]
    const Header = dynamic(() => import('@/components/headers/header'))

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    return (
        <ContainerPrimary className="relative flex flex-col gap-8">
            <Header mobile />
            {/* <Breadcrumb className="mt-5 hidden lg:flex" data={breadcrumbData} /> */}
            {/* <TopBanner />
            <TopCarousel className="hidden lg:inline" items={topCarouselData} /> */}
            <ProductsList slug={slug} description="" title="" />
        </ContainerPrimary>
    )
}
