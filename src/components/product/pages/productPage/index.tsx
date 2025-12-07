'use client'

import { useEffect } from 'react'
import { useParams } from 'next/navigation'
import { useMediaQuery } from 'usehooks-ts'

import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import { FieldsValueProduct, Product } from '@/components/product/type'
import { TFaqItem } from '@/types/product'
import DesktopScreen from './DesktopScreen'
import MobileScreen from './MobileScreen'

interface IProps {
    productSSR?: GetProductBySlugResult
}

export default function ProductPage({ productSSR }: IProps) {
    const { slug } = useParams()
    const {
        product,
        suggestedInstance,
        sellers,
        selectedInstance,
        clearSelectedOptions,
    } = useProductData()

    useEffect(() => {
        clearSelectedOptions()
    }, [slug])

    const isLg = useMediaQuery('(min-width: 1024px)')

    const highlights: Product['highlights'] =
        product?.highlights || productSSR?.product?.highlights || []
    const description: Product['description'] = product?.description ||
        productSSR?.product?.description || { html: '' }
    const fieldsValue: FieldsValueProduct[] =
        suggestedInstance?.fieldsValue ??
        productSSR?.suggestedProductInstances?.[0]?.fieldsValue
    const videoLink =
        product?.videoEmbedCode || productSSR?.product?.videoEmbedCode || ''

    return (
        <>
            {isLg ? (
                <DesktopScreen
                    productSSR={productSSR}
                    product={product}
                    suggestedInstance={suggestedInstance}
                    selectedInstance={selectedInstance}
                    sellers={sellers}
                    highlights={highlights}
                    description={description}
                    fieldsValue={fieldsValue}
                    faqList={[]}
                    videoLink={videoLink}
                />
            ) : (
                <MobileScreen
                    productSSR={productSSR}
                    product={product}
                    suggestedInstance={suggestedInstance}
                    selectedInstance={selectedInstance}
                    sellers={sellers}
                    highlights={highlights}
                    description={description}
                    fieldsValue={fieldsValue}
                    faqList={[]}
                    videoLink={videoLink}
                />
            )}
        </>
    )
}
