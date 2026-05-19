import { FC } from 'react'

import ProductTitle from './ProductTitle'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import { Separator } from '@/components/ui/separator'
import FeatureSelect from '@/components/product/features/select'
import FeatureColors from '@/components/product/features/colors'
import ButtonAddToCart from '@/components/buttons/addToCart'
import ShowProperties from '@/components/product/info/ShowProperties'
import WarrantySection from './WarrantySection'
import DeliverySection from './DeliverySection'
import ShopSection from './ShopSection'

interface IProps {
    productSSR: GetProductBySlugResult
}

const ProductInfo: FC<IProps> = ({ productSSR }) => {
    console.log({ productSSR })
    const { attributes, suggestedInstance, selectedInstance } = useProductData()
    const product = productSSR?.product
    const productName = `${productSSR?.product?.name}  کد${productSSR?.product?.code}`
    const productBrandSlug =
        productSSR?.product?.brand?.slug || product?.brand?.slug || ''

    const selectedInstanceSSR = productSSR?.suggestedProductInstances?.filter(
        (item) => item?.id === selectedInstance?.id
    )?.[0]

    return (
        <section className="flex flex-col gap-6">
            <ProductTitle
                productBrandSlug={productBrandSlug}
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

            <ButtonAddToCart
                showOutOfStuckText={
                    !(productSSR?.suggestedProductInstances?.[0]?.amount > 0)
                }
                className="hidden w-full lg:flex"
            />

            <ShowProperties productSSR={productSSR} />

            <WarrantySection
                city={selectedInstanceSSR?.store?.address?.city?.name}
            />
            <Separator />

            <DeliverySection productInstanceId={selectedInstance?.id} />
            <Separator />

            <ShopSection store={selectedInstanceSSR?.store} />
        </section>
    )
}

export default ProductInfo
