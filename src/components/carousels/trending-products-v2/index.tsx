'use client'
import useTrendingProduct from '@/queries/widgets/useTrendingProduct'
import CarouselProducts from '../products'

export default function TrendingProductsV2({
    isMobile,
}: {
    isMobile: boolean
}) {
    const { data, isFetching } = useTrendingProduct()

    const carouselData = data?.result
    return (
        <CarouselProducts
            isMobile={isMobile}
            loading={isFetching}
            title={carouselData?.title}
            subTitle={carouselData?.description}
            viewAll={carouselData?.viewAll}
            data={carouselData?.data}
        />
    )
}
