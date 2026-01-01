import SearchPage from '@/components/searchPage'
import { Response } from '@/queries/types'
import { ResultPLP } from '@/queries/productList/getProductList'
import ContainerPrimary from '@/components/containers/primary'
import ProductGrid from '@/components/productList/products/ProductGrid'

const SITE_ORIGIN = 'https://4sough.com'
const apiBase = process.env.NEXT_PUBLIC_API_URL
const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE || '20'

async function fetchInitialSearch({
    q,
    locale,
}: {
    q: string
    locale: string
}): Promise<Response<ResultPLP>> {
    const search = q ? '&q=' + q : ''
    const searchUrl = `/v1/search/global?offset=0&size=${size}${search}`

    return fetch(`${apiBase}${searchUrl}`, {
        headers: {
            'Accept-Language': locale,
        },
        next: { revalidate: 600 },
    }).then((res) => res.json())
}

export async function generateMetadata({
    params,
    searchParams,
}: {
    params: { slug: string; locale: string }
    searchParams: { q?: string }
}) {
    const q = searchParams.q
    return {
        title: q ? `Search results for ${q}` : 'Search',
        description: q ? `Find products matching ${q}` : 'Search for products',
        robots: {
            follow: process.env.NEXT_PUBLIC_ENV === 'production',
            index: process.env.NEXT_PUBLIC_ENV === 'production',
        },
    }
}

export default async function Page({
    params,
    searchParams,
}: {
    params: { slug: string; locale: string }
    searchParams: { q?: string }
}) {
    const q = searchParams.q
    const initialData = q
        ? await fetchInitialSearch({ q, locale: params.locale })
        : null
    const products = initialData?.result?.products
    const hasInitialProducts = !!products?.length

    return (
        <ContainerPrimary>
            <SearchPage
                initialData={initialData}
                hasInitialProducts={hasInitialProducts}
            />{' '}
        </ContainerPrimary>
    )
}
