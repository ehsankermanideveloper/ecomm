import { getTranslations } from 'next-intl/server'
import type { FC } from 'react'

interface ProductListTitleProps {
    title: string
    description: string
    className?: string
    productName: string
    productModel: string
}

const ProductListTitle: FC<ProductListTitleProps> = async ({
    description,

    title,
    productModel,
    productName,
    className,
}) => {
    const t = await getTranslations()
    return (
        <div className={`flex flex-col justify-start gap-2 ${className}`}>
            <h1 className="flex flex-row items-center justify-start gap-1 text-xl font-bold text-grayscale-950 lg:text-2xl">
                {t('products-category') + ' ' + title}
                {/* {productName} */}
                {/* <span className="font-normal text-[#666465] ">{`(${productCount} ${t('items')})`}</span> */}
            </h1>
            {/* <span className="hidden text-lg font-normal text-[#595d62] lg:inline">
                {description}
            </span> */}
        </div>
    )
}
export default ProductListTitle
