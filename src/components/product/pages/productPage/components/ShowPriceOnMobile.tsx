'use client'
import ShowPrice from '@/components/showPrice'
import useProductData from '@/queries/product/useProductData'
import useProductPrice from '@/queries/product/useProductPrice'

export default function ShowPriceOnMobile() {
    const {suggestedInstance}=useProductData()
    const { productSuggestedPrice } = useProductPrice()
    const price = productSuggestedPrice(suggestedInstance?.id)
    return (
        <ShowPrice
            price={price}
            className="text-base font-bold text-grayscale-950"
        />
    )
}
