'use client'
import Breadcrumb from '@/components/breadcrumb'
import ProductsList from '@/components/productList'
import searchProduct from '@/queries/search/searchProduct'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'next/navigation'
import type { FC } from 'react'

interface SearchProps {}

const Search: FC<SearchProps> = () => {
    const searchParams = useSearchParams()

    const searchKey = searchParams.get('q')

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    const { data: searchProductData } = useQuery({
        queryKey: ['search-product', searchKey],
        queryFn: async () => await searchProduct(searchKey),
    })

    const slug = searchProductData?.result?.categories[0]?.slug

    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-8">
            <Breadcrumb className="mt-5 hidden lg:flex" data={breadcrumbData} />
            <ProductsList slug={slug} description="" title="" />
        </div>
    )
}
export default Search
