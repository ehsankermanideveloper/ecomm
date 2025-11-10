import { FC } from 'react'

import ProductTitle from './ProductTitle'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import FeatureSelect from '@/components/product/features/select'
import FeatureColors from '@/components/product/features/colors'
import ButtonAddToCart from '@/components/buttons/addToCart'
import ShowProperties from '@/components/product/info/ShowProperties'
import WarrantySection from './WarrantySection'
import DeliverySection from './DeliverySection'
import ShopSection from './ShopSection'

interface IProps {
    productSSR?: GetProductBySlugResult
}

const ProductInfo: FC<IProps> = ({ productSSR }) => {
    const { attributes, suggestedInstance, product, selectedInstance } =
        useProductData()

    const productName = productSSR?.product?.name || product?.name || ''
    const productBrand =
        productSSR?.product?.brand?.title || product?.brand?.title || ''
    const selectedInstanceP =
        selectedInstance ?? productSSR?.suggestedProductInstances?.[0]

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
                <>
                    <ul className="flex flex-col gap-6">
                        {attributes?.map((item, index) => {
                            return (
                                <li key={index}>
                                    {item?.field.type === 'select' && (
                                        <FeatureSelect
                                            {...item}
                                            index={index}
                                        />
                                    )}

                                    {item?.field.type === 'color' && (
                                        <FeatureColors
                                            {...item}
                                            index={index}
                                        />
                                    )}
                                </li>
                            )
                        })}
                    </ul>
                    <div className="h-[1px] w-full bg-grayscale-200" />
                </>
            )}

            <ButtonAddToCart className="w-full" />

            <ShowProperties productSSR={productSSR} />

            <WarrantySection />
            <div className="h-[1px] w-full bg-grayscale-200" />

            <DeliverySection />
            <div className="h-[1px] w-full bg-grayscale-200" />

            <ShopSection store={selectedInstanceP?.store} />
        </section>
    )
}

export default ProductInfo
