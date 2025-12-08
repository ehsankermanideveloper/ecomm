'use client'
import React from 'react'
import Breadcrumb from '../breadcrumb'
import { useParams } from 'next/navigation'
import useFilterQuery from '@/hooks/useFilterQuery'
import { useGetProductList } from '@/queries/productList/getProductList'

export default function ShowBreadCrump() {
    const { slug } = useParams()

    const { query, sort } = useFilterQuery()

    const { data } = useGetProductList({
        query,
        slug: slug as string,
        sort,
    })
    return (
        <Breadcrumb
            className="col-span-12 -mb-6 mt-6 px-4"
            data={
                data?.pages[0]?.result?.category?.hierarchyCategories?.map(
                    (category) => ({
                        title: category.name,
                        url: `/search/${category.slug}`,
                    })
                ) ?? []
            }
        />
    )
}
