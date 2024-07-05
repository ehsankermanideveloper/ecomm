import { cn } from '@/lib/utils'
import type { FC } from 'react'

interface ProductListTitleProps {
    productCount: number
    title: string
    description: string
    className?: string
}

const ProductListTitle: FC<ProductListTitleProps> = ({
    description,
    productCount,
    title,
    className,
}) => {
    return (
        <div className={cn('flex flex-col justify-start gap-2', className)}>
            <span className="flex flex-row items-center justify-start gap-1 text-2xl font-bold text-[#000]">
                {title}
                <span className="font-normal text-[#666465]">{`(+${productCount})`}</span>
            </span>
            <span className="hidden text-lg font-normal text-[#595d62] lg:inline">
                {description}
            </span>
        </div>
    )
}
export default ProductListTitle
