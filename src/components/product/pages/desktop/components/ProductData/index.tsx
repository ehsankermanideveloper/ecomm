import { FC } from 'react'
import { useTranslations } from 'next-intl'

import { Product } from '@/components/product/type'
import Services from './Services'
import Highlights from './Highlights'

interface IProps {
    highlights: Product['highlights']
}

const ProductData: FC<IProps> = ({ highlights }) => {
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
        </section>
    )
}

export default ProductData
