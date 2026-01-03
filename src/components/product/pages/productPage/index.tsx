import { FieldsValueProduct, Product } from '@/components/product/type'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
import { SuggestedInstanceProps } from '@/components/product/type'
import DesktopScreen from './DesktopScreen'
import MobileScreen from './MobileScreen'

interface IProps {
    productSSR?: GetProductBySlugResult
}

export default function ProductPage({ productSSR }: IProps) {
    const product = productSSR?.product
    const suggestedInstance = productSSR?.suggestedProductInstances?.[0] || { fieldsValue: [] }
    const selectedInstance = suggestedInstance
    const sellers = productSSR?.suggestedProductInstances?.slice(1) || []
    
    const highlights: Product['highlights'] =
        product?.highlights || []
    const description: Product['description'] = product?.description || { html: '' }
    const fieldsValue: FieldsValueProduct[] =
        suggestedInstance?.fieldsValue || []
    const videoLink = product?.videoEmbedCode || ''

    return (
        <>
            <DesktopScreen
                productSSR={productSSR}
                product={product}
                suggestedInstance={suggestedInstance as SuggestedInstanceProps}
                selectedInstance={selectedInstance as SuggestedInstanceProps}
                sellers={sellers}
                highlights={highlights}
                description={description}
                fieldsValue={fieldsValue}
                faqList={[]}
                videoLink={videoLink}
            />
            <MobileScreen
                productSSR={productSSR}
                product={product}
                suggestedInstance={suggestedInstance as SuggestedInstanceProps}
                selectedInstance={selectedInstance as SuggestedInstanceProps}
                sellers={sellers}
                highlights={highlights}
                description={description}
                fieldsValue={fieldsValue}
                faqList={[]}
                videoLink={videoLink}
            />
        </>
    )
}
