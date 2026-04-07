'use client'

import { FC } from 'react'

import ButtonAddToCart from '@/components/buttons/addToCart'
import FeatureColors from '@/components/product/features/colors'
import FeatureSelect from '@/components/product/features/select'
import ShowProperties from '@/components/product/info/ShowProperties'
import { Separator } from '@/components/ui/separator'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import DeliverySection from './DeliverySection'
import ProductTitle from './ProductTitle'
import ShopSection from './ShopSection'
import WarrantySection from './WarrantySection'

interface IProps {
    productSSR: GetProductBySlugResult
}

const ProductInfoClient: FC<IProps> = ({ productSSR }) => {
    const { attributes, selectedInstance } = useProductData(productSSR)
    const product = productSSR?.product

    const productName = productSSR?.product?.name || product?.name || ''
    const productBrand =
        productSSR?.product?.brand?.title || product?.brand?.title || ''

    const selectedInstanceSSR = productSSR?.suggestedProductInstances?.filter(
        (item) => item?.id === selectedInstance?.id
    )?.[0]
    const productBrandCode =
        productSSR?.product?.brand?.code ?? product?.brand?.code ?? ''

    return (
        <div className="flex flex-col gap-6">
            <ProductTitle
                brand={productBrand}
                brandCode={productBrandCode}
                name={productName}
                selectedInstance={selectedInstanceSSR}
                suggestedInstance={selectedInstanceSSR}
                productId={product?.id || ''}
            />
            <Separator />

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
                    <Separator />
                </>
            )}

            <ButtonAddToCart className="hidden w-full lg:flex" />

            <ShowProperties productSSR={productSSR} />

            <WarrantySection
                city={selectedInstanceSSR?.store?.address?.city?.name}
            />
            <Separator />

            <DeliverySection productInstanceId={selectedInstance?.id} />
            <Separator />

            <ShopSection store={selectedInstanceSSR?.store} />
        </div>
    )
}

export default ProductInfoClient
