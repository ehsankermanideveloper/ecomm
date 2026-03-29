'use client'
import ShowPrice from '@/components/showPrice'
import useProductData from '@/queries/product/useProductData'

export default function ShowPriceOnMobile() {
    const { productSuggestedPrice } = useProductData()
    return (
        <ShowPrice
            price={productSuggestedPrice}
            className="text-base font-bold text-grayscale-950"
        />
    )
}
