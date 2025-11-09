import { FC, Fragment } from 'react'
import { useTranslations } from 'next-intl'

import ProductTitle from './ProductTitle'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import Divider from '@/components/divider'
import FeatureSelect from '@/components/product/features/select'
import FeatureColors from '@/components/product/features/colors'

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

            {product && !product?.isSimpleProduct && (
                <ul className="flex flex-col gap-6">
                    {attributes?.map((item, index) => {
                        return (
                            <li key={index}>
                                {item?.field.type === 'select' && (
                                    <FeatureSelect {...item} index={index} />
                                )}

                                {item?.field.type === 'color' && (
                                    <FeatureColors {...item} index={index} />
                                )}
                            </li>
                        )
                    })}
                    <div className="h-[1px] w-full bg-grayscale-200" />
                </ul>
            )}
        </section>
    )
}

export default ProductInfo
