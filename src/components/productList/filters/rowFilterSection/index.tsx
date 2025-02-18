import type { FC, ReactNode } from 'react'
import SortBy from '../../SortBy'
// import Filters from './Filters'
import { cn } from '@/lib/utils'
import { SortOptionItem } from '@/queries/productList/getProductList'

interface indexProps {
    className?: string
    children?: ReactNode
    sortOptions?: SortOptionItem[]
    onSelectSort?: (value: string) => void
    currentSort?: string
}

const RowFilterSection: FC<indexProps> = ({
    className,
    children,
    sortOptions,
    currentSort,
    onSelectSort,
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
            <SortBy
                value={currentSort}
                sortOptions={sortOptions}
                onSelect={onSelectSort}
            />
        </div>
    )
}
export default RowFilterSection
