'use client'
import useSpecialProduct from '@/queries/widgets/useSpecialProduct'
import CarouselProducts from '../products'

export default function SpecialProducts() {
    const { data, isFetching } = useSpecialProduct()

    const carouselData = data?.result

    if (carouselData?.data?.length === 0) return <></>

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
