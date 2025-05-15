import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'

interface ProductListTitleProps {
    productCount: number
    title: string
    description: string
    className?: string
    productName: string
    productModel: string
}

const ProductListTitle: FC<ProductListTitleProps> = ({
    description,
    productCount,
    title,
    productModel,
    productName,
    className,
}) => {
    const t = useTranslations()
    return (
        <div className={cn('flex flex-col justify-start gap-2', className)}>
            <span className="flex flex-row items-center justify-start gap-1 text-xl font-bold text-grayscale-950 lg:text-2xl">
                {title}
                {/* {productName} */}
                {/* <span className="font-normal text-[#666465] ">{`(${productCount} ${t('items')})`}</span> */}
            </span>
            {/* <span className="hidden text-lg font-normal text-[#595d62] lg:inline">
                {description}
            </span> */}
        </div>
    )
}
export default ProductListTitle
