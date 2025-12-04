'use client'

import useSpecialProduct from '@/queries/widgets/useSpecialProduct'
import CarouselProducts from '../products'
import useUserData from '@/queries/user/useUserData'

export default function SpecialProducts() {
    const { accessToken } = useUserData()
    const { data, isFetching } = useSpecialProduct()
    const carouselData = data?.result

    if (!accessToken) return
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
