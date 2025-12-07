'use client'

import useSpecialProduct from '@/queries/widgets/useSpecialProduct'
import CarouselProducts from '../products'
import useUserData from '@/queries/user/useUserData'

export default function SpecialProducts() {
    const { accessToken } = useUserData()
    const { data, isFetching } = useSpecialProduct()
    const result = data?.result

    if (!accessToken || result?.data?.length === 0) return
    return (
        <CarouselProducts
            loading={isFetching}
            title={result?.title}
            subTitle={result?.description}
            viewAll={result?.viewAll}
            data={result?.data}
        />
    )
}
