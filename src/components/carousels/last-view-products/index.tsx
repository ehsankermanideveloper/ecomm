'use client'
import useLastViewProduct from '@/queries/widgets/useLastViewProduct'
import CarouselProducts from '../products'

export default function LastViewProducts() {
    const { data, isFetching } = useLastViewProduct()

    const carouselData = data?.result

    if (!carouselData) return

    return (
        <CarouselProducts
            loading={isFetching}
            title={carouselData?.title}
            subTitle={carouselData?.description}
            viewAll={carouselData?.viewAll}
            data={carouselData?.data}
            unmountClassName="[&_.swiper-slide]:w-[268.22px] rtl:[&_.swiper-slide]:ml-[30px] ltr:[&_.swiper-slide]:mr-[30px]"
        />
    )
}
