import { FC } from 'react'
import { useTranslations } from 'next-intl'

import { FieldsValueProduct, Product } from '@/components/product/type'
import Services from './Services'
import Highlights from './Highlights'
import ProductDescription from './ProductDescription'
import Specifications from './specifications'
import ReturnPolicy from './ReturnPolicy'
import { TFaqItem } from '@/types/product'
import ProductFaq from './productFaq'

interface IProps {
    highlights: Product['highlights']
    description: Product['description']
    fieldsValue: FieldsValueProduct[]
    faqList: TFaqItem[]
}

const ProductData: FC<IProps> = ({
    highlights,
    description,
    fieldsValue,
    faqList,
}) => {
    const t = useTranslations()

    return (
        <section className="flex flex-col gap-5">
            <Services />
            <div className="h-[1px] w-full bg-grayscale-200" />

            <span className="text-xl font-bold text-grayscale-950">
                {t('about-item')}
            </span>

            {highlights && highlights?.length > 0 && (
                <>
                    <Highlights highlights={highlights} />
                    <div className="h-[1px] w-full bg-grayscale-200" />
                </>
            )}

            <ProductDescription description={description} />
            <div className="h-[1px] w-full bg-grayscale-200" />

            <Specifications fieldsValue={fieldsValue} />
            <div className="h-[1px] w-full bg-grayscale-200" />

            <ReturnPolicy />
            <div className="h-[1px] w-full bg-grayscale-200" />

            <ProductFaq faqList={faqList} />
            <div className="h-[1px] w-full bg-grayscale-200" />
        </section>
    )
}

export default ProductData
