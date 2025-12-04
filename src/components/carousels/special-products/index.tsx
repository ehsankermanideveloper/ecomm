'use client'
import useSpecialProduct from '@/queries/widgets/useSpecialProduct'
import CarouselProducts from '../products'
import { cn } from '@/lib/utils'

export default function SpecialProducts() {
    const { data, isFetching } = useSpecialProduct()

    const carouselData = data?.result

    return (
        <div
            className={cn(
                'overflow-hidden',
                carouselData?.data?.length === 0 ? 'h-0' : ''
            )}
        >
            <CarouselProducts
                loading={isFetching}
                title={carouselData?.title}
                subTitle={carouselData?.description}
                viewAll={carouselData?.viewAll}
                data={carouselData?.data}
            />
        </div>
    )
}
