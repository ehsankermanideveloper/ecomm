'use client'
import useLastViewProduct from '@/queries/widgets/useLastViewProduct'
import CarouselProducts from '../products'

export default function LastViewProducts() {
    const { data, isFetching } = useLastViewProduct()

    const carouselData = data?.result

    return (
        <CarouselProducts
           
            loading={isFetching}
            title={carouselData?.title}
            subTitle={carouselData?.description}
            viewAll={carouselData?.viewAll}
            data={carouselData?.data}
        />
    )
}
