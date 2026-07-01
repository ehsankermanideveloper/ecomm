import CarouselProducts from '@/components/carousels/products'
import { getRelatedProductSSR } from '@/queries/product/getRelatedProductSSR'
import { getLocale } from 'next-intl/server'

interface RelatedProductProps {
    categorySlug?: string
    productId?: string
}

export default async function RelatedProduct({
    categorySlug,
    productId,
}: RelatedProductProps) {
    const locale = await getLocale()
    const titleId = 'related-products-title'

    const data = await getRelatedProductSSR({
        locale,
        categorySlug,
        productId,
    })

    if ((data?.result?.data?.length ?? 0) < 2) {
        return null
    }

    const title = data?.result?.title

    return (
        <section aria-labelledby={titleId}>
            {!title && (
                <h2 id={titleId} className="sr-only">
                    Related products
                </h2>
            )}
            <CarouselProducts
                title={title}
                titleId={titleId}
                subTitle={data?.result?.description}
                data={data?.result?.data}
                viewAll={{
                    exist: true,
                    url:
                        data?.result?.viewAll?.url || `/search/${categorySlug}`,
                }}
                style="2"
            />
        </section>
    )
}
