'use client'
import ShowPrice from '@/components/showPrice'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import useProductBaseInfo from '@/queries/product/useProductBaseInfo'
type ShowPriceOnMobileProps = {
    productSSR: GetProductBySlugResult
}

export default function ShowPriceOnMobile({
    productSSR,
}: ShowPriceOnMobileProps) {
    const { suggestedInstance } = useProductData(productSSR)
    const { productSuggestedPrice } = useProductBaseInfo()
    const price = productSuggestedPrice(suggestedInstance?.id)

    return (
        <ShowPrice
            price={price}
            className="text-base font-bold text-grayscale-950"
        />
    )
}
