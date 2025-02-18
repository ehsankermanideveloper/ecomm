import type { FC, ReactNode } from 'react'
import SortBy from '../../SortBy'
// import Filters from './Filters'
import { cn } from '@/lib/utils'
import { SortOptionItem } from '@/queries/productList/getProductList'

interface indexProps {
    className?: string
    children?: ReactNode
    sortOptions: SortOptionItem[]
}

const RowFilterSection: FC<indexProps> = ({
    className,
    children,
    sortOptions,
}) => {
    return (
        <div
            className={cn(
                'my-2 flex w-full flex-row justify-between',
                className
            )}
        >
            {children}
            {/* <Filters /> */}
            <div />
            <SortBy sortOptions={sortOptions} />
        </div>
    )
}
export default RowFilterSection
