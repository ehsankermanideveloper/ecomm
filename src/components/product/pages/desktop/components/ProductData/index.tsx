import { FC } from 'react'
import { useTranslations } from 'next-intl'

import { Product } from '@/components/product/type'
import Services from './Services'
import Highlights from './Highlights'
import ProductDescription from './ProductDescription'

interface IProps {
    highlights: Product['highlights']
    description: Product['description']
}

const ProductData: FC<IProps> = ({ highlights, description }) => {
    const t = useTranslations()

    return (
        <section className="flex flex-col gap-5">
            <Services />
            <div className="h-[1px] w-full bg-grayscale-200" />

            <span className="text-xl font-bold text-grayscale-950">
                {t('about-item')}
            </span>

            {highlights && highlights?.length > 0 && (
                <Highlights highlights={highlights} />
            )}

            <div className="h-[1px] w-full bg-grayscale-200" />

            <ProductDescription description={description} />
        </section>
    )
}

export default ProductData
