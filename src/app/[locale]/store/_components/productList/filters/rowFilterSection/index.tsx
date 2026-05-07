'use client'
import type { FC, ReactNode } from 'react'
import { useGetProductList } from '@/app/[locale]/store/_hooks/useProducts'
import SortBy from '@/components/productList/SortBy'
import useFilterQuery from '@/hooks/useFilterQuery'
import { cn } from '@/lib/utils'
import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'

interface indexProps {
    className?: string
    children?: ReactNode
    searchData?: any
    data?: Response<ResultPLP>
    storeId?: string
}

const RowFilterSection: FC<indexProps> = ({
    className,
    searchData: searchDataProp,
    storeId,
}) => {
    const { query, sort, setSort } = useFilterQuery()

    const { data } = useGetProductList({
        query,
        storeId,
        sort,
    })

    const currentSort = data?.pages?.[0]?.result?.sort?.current

    const sortOptions = data?.pages?.[0].result?.sortOptions

    return (
        <div className={cn('flex w-full flex-row justify-start', className)}>
            <SortBy
                value={sort ?? currentSort}
                sortOptions={sortOptions}
                onSelect={setSort}
            />
        </div>
    )
}
export default RowFilterSection
