import { FC } from 'react'

import { FieldsValueProduct, Product } from '@/components/product/type'
import ProductDataClient from './ProductDataClient'
import { TFaqItem } from '@/types/product'

interface IProps {
    productName: string
    productCode: string
    highlights: Product['highlights']
    description: Product['description']
    fieldsValue: FieldsValueProduct[]
    faqList: TFaqItem[]
    videoLink?: string
}

const ProductData: FC<IProps> = ({
    productName,
    productCode,
    highlights,
    description,
    fieldsValue,
    faqList,
    videoLink,
}) => {
    return (
        <ProductDataClient
            productName={`${productName} کد ${productCode}`}
            highlights={highlights}
            description={description}
            fieldsValue={fieldsValue}
            faqList={faqList}
            videoLink={videoLink}
        />
    )
}

export default ProductData
