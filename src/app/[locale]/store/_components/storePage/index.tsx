'use client'
import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import { useTranslations } from 'next-intl'
import ProductsList from '../productList'

interface IPropsPage {
    products?: Response<ResultPLP>
    storeId?: string
}

export default function StorePage({ products, storeId }: IPropsPage) {
    const t = useTranslations()

    return (
        <ProductsList
            description=""
            title={t('all-items')}
            initialData={products}
            initialFilters={products?.result?.filters}
            titleFilter={t('filters')}
            storeId={storeId}
        />
    )
}
