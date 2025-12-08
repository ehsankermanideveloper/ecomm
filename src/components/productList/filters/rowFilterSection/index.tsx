'use client'
import type { FC, ReactNode } from 'react'
import SortBy from '../../SortBy'
// import Filters from './Filters'
import { cn } from '@/lib/utils'
import {
    SortOptionItem,
    useGetProductList,
} from '@/queries/productList/getProductList'
import { useParams } from 'next/navigation'
import useFilterQuery from '@/hooks/useFilterQuery'

interface indexProps {
    className?: string
    children?: ReactNode
}

const RowFilterSection: FC<indexProps> = ({ className }) => {
    const { slug } = useParams()

    const { query, sort, setSort } = useFilterQuery()

    const { data} = useGetProductList({
        query,
        slug: slug as string,
        sort,
    })

    const currentSort = data?.pages?.[0]?.result?.sort?.current

    const sortOptions = data?.pages?.[0].result?.sortOptions

    return (
        <div className={cn('flex w-full flex-row justify-start', className)}>
            <SortBy
                value={currentSort}
                sortOptions={sortOptions}
                onSelect={setSort}
            />
        </div>
    )
}
export default RowFilterSection
