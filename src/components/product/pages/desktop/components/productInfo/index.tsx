import { FC } from 'react'
import { useTranslations } from 'next-intl'

import ProductTitle from './ProductTitle'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import useReviewRating from '@/hooks/useReviewRating'

interface IProps {
    productSSR: GetProductBySlugResult | null
}

const ProductInfo: FC<IProps> = ({ productSSR }) => {
    const t = useTranslations()
    const { attributes, suggestedInstance, product, selectedInstance } =
        useProductData()

    const productName = productSSR?.product?.name || product?.name || ''
    const productBrand =
        productSSR?.product?.brand?.title || product?.brand?.title || ''

    return (
        <section className="flex flex-col gap-6">
            <ProductTitle
                brand={productBrand}
                name={productName}
                selectedInstance={selectedInstance}
                suggestedInstance={suggestedInstance}
                productId={product?.id || ''}
            />
            <div className="h-[1px] w-full bg-grayscale-200" />
        </section>
    )
}

export default ProductInfo
