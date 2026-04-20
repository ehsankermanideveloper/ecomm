'use client'
import ShowPrice from '@/components/showPrice'
import useProductData, { GetProductBySlugResult } from '@/queries/product/useProductData'
import useProductPrice from '@/queries/product/useProductPrice'
type ShowPriceOnMobileProps={
    productSSR: GetProductBySlugResult
}

export default function ShowPriceOnMobile({productSSR}:ShowPriceOnMobileProps) {
    const { suggestedInstance,selectedInstance } = useProductData(productSSR)
    const { productSuggestedPrice } = useProductPrice()
    const price = productSuggestedPrice(suggestedInstance?.id)
    console.log({ price,  suggestedInstance ,selectedInstance})
    return (
        <ShowPrice
            price={price}
            className="text-base font-bold text-grayscale-950"
        />
    )
}
