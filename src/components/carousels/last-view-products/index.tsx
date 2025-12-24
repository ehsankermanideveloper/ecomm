'use client'
import useLastViewProduct from '@/queries/widgets/useLastViewProduct'
import CarouselProducts from '../products'

export default function LastViewProducts({ isMobile }: { isMobile: boolean }) {
    const { data, isFetching } = useLastViewProduct()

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
