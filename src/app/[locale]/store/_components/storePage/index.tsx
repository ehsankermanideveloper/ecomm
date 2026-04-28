'use client'
import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import { useTranslations } from 'next-intl'
import Search from '../Search'
import ProductsList from '../productList'
import { useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

interface IPropsPage {
    products?: Response<ResultPLP>
    storeId?: string
}

export default function StorePage({ products, storeId }: IPropsPage) {
    const t = useTranslations()

    return (
        <div>
            <div className="flex pb-6">
                <Search className="ms-auto" queryName="search" />
            </div>

            <ProductsList
                description=""
                title={t('all-items')}
                initialData={products}
                initialFilters={products?.result?.filters}
                titleFilter={t('filters')}
                storeId={storeId}
            />
        </div>
    )
}
