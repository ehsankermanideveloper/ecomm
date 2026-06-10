import { useTranslations } from 'next-intl'
import { type FC } from 'react'

interface ProductListTitleProps {
    title: string
    description: string
    className?: string
    productName: string
    productModel: string
    HeadingTag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
}

const ProductListTitle: FC<ProductListTitleProps> = ({
    description,

    title,
    productModel,
    productName,
    className,
    HeadingTag = 'h1',
}) => {
    const t = useTranslations()
    return (
        <div className={`flex flex-col justify-start gap-2 ${className}`}>
            <HeadingTag className="flex flex-row items-center justify-start gap-1 text-xl font-bold text-grayscale-950 lg:text-2xl">
                {title}
                {/* {productName} */}
                {/* <span className="font-normal text-[#666465] ">{`(${productCount} ${t('items')})`}</span> */}
            </HeadingTag>
            {/* <span className="hidden text-lg font-normal text-[#595d62] lg:inline">
                {description}
            </span> */}
        </div>
    )
}
export default ProductListTitle
