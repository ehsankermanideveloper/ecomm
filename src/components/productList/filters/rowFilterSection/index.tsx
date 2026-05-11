'use client'
import type { FC, ReactNode } from 'react'
import SortBy from '../../SortBy'
// import Filters from './Filters'
import { cn } from '@/lib/utils'
import {
    SortOptionItem,
    useGetProductList,
} from '@/queries/productList/getProductList'
import { useParams, useSearchParams } from 'next/navigation'
import useFilterQuery from '@/hooks/useFilterQuery'
import useProductSearch from '@/queries/search/useProductSearch'

interface indexProps {
    className?: string
    children?: ReactNode
    searchData?: any
}

const RowFilterSection: FC<indexProps> = ({
    className,
    searchData: searchDataProp,
}) => {
    const { slug } = useParams()
    const searchParams = useSearchParams()
    const q = searchParams.get('q') as string

    const url = searchParams.get('url') as string
    const keyword = searchParams.get('keyword') as string

    const { query, sort, setSort } = useFilterQuery()

    const { data: searchData } = useProductSearch({
        q,
        query,
        url,
        keyword,
        enabled: !searchDataProp,
    })
    const { data } = useGetProductList({
        query,
        slug: slug as string,
        // sort,
    })

    const currentSort = !slug
        ? (searchDataProp ?? searchData)?.pages?.[0]?.result?.sort?.current
        : data?.pages?.[0]?.result?.sort?.current

    const sortOptions = !slug
        ? (searchDataProp ?? searchData)?.pages?.[0].result?.sortOptions
        : data?.pages?.[0].result?.sortOptions

    return (
        <div className={cn('flex w-full flex-row justify-start', className)}>
            <SortBy
                value={sort || currentSort}
                sortOptions={sortOptions}
                onSelect={setSort}
            />
        </div>
    )
}
export default RowFilterSection
