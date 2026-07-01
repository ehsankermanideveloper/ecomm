import TrendCarouselProducts from '@/components/carousels/products/TrendProductsCarousel'
import { getTrendingProductSSR } from '@/queries/product/getTrendingProductSSR'
import { getLocale } from 'next-intl/server'

interface ITrendingProductProps {
    categorySlug?: string
    categoryId?: string
}

export default async function TrendingProducts({
    categorySlug,
    categoryId,
}: ITrendingProductProps) {
    const locale = await getLocale()
    const titleId = 'trending-products-title'

    const data = await getTrendingProductSSR({
        locale,
        categoryId,
    })

    if ((data?.result?.data?.length ?? 0) === 0) {
        return null
    }

    const title = data?.result?.title

    return (
        <section aria-labelledby={titleId}>
            {!title && (
                <h2 id={titleId} className="sr-only">
                    Trending products
                </h2>
            )}
            <TrendCarouselProducts
                title={title}
                titleId={titleId}
                subTitle={data?.result?.description}
                data={data?.result?.data}
                viewAll={{
                    exist: true,
                    url:
                        data?.result?.viewAll?.url || `/search/${categorySlug}`,
                }}
            />
        </section>
    )
}
