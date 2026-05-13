'use client'
import type { FC, ReactNode } from 'react'

// import Filters from './Filters'
import SortBy from '@/components/productList/SortBy'
import useFilterQuery from '@/hooks/useFilterQuery'
import { cn } from '@/lib/utils'
import { ProductListDataType } from '@/queries/search/useProductSearch'
import { InfiniteData } from '@tanstack/react-query'

interface indexProps {
    className?: string
    children?: ReactNode
    searchData?: InfiniteData<ProductListDataType, unknown> | undefined
}

const RowFilterSection: FC<indexProps> = ({ className, searchData }) => {
    const { sort, setSort } = useFilterQuery()

    const currentSort = searchData?.pages?.[0]?.result?.sort?.current

    const sortOptions = searchData?.pages?.[0].result?.sortOptions

    return (
        <div className={cn('flex w-full flex-row justify-start', className)}>
            <SortBy
                value={sort || String(currentSort)}
                sortOptions={sortOptions}
                onSelect={setSort}
            />
        </div>
    )
}
export default RowFilterSection
