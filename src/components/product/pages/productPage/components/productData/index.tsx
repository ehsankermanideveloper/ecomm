import { FC } from 'react'
import { useTranslations } from 'next-intl'

import { FieldsValueProduct, Product } from '@/components/product/type'
import Services from './Services'
import Highlights from './Highlights'
import ProductDescription from './ProductDescription'
import Specifications from './specifications'
import EmbedVideo from './EmbedVideo'
import ReturnPolicy from './ReturnPolicy'
import { TFaqItem } from '@/types/product'
import ProductFaq from './productFaq'
import { Separator } from '@/components/ui/separator'

interface IProps {
    productName: string
    highlights: Product['highlights']
    description: Product['description']
    fieldsValue: FieldsValueProduct[]
    faqList: TFaqItem[]
    videoLink?: string
}

const ProductData: FC<IProps> = ({
    productName,
    highlights,
    description,
    fieldsValue,
    faqList,
    videoLink,
}) => {
    const t = useTranslations()

    return (
        <section className="flex flex-col gap-5">
            <Services />
            <Separator />

            <h2 className="text-xl font-bold text-grayscale-950">
                {t('about-item')} ({productName})
            </h2>

            {highlights && highlights?.length > 0 && (
                <>
                    <Highlights highlights={highlights} />
                    <Separator />
                </>
            )}

            <ProductDescription description={description} />
            <Separator />

            <Specifications fieldsValue={fieldsValue} />
            <Separator />

            {videoLink && (
                <>
                    <EmbedVideo videoLink={videoLink ?? ''} />
                    <Separator />
                </>
            )}

            <ReturnPolicy />
            <Separator />

            {/* <ProductFaq faqList={faqList} />
            <Separator /> */}
        </section>
    )
}

export default ProductData
