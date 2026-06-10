import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import { getTranslations } from 'next-intl/server'
import ProductsList from '../productList'
import { StoreShopTab } from '../StoreShopTabs'
import { cn } from '@/lib/utils'

interface IPropsPage {
    products?: Response<ResultPLP>
    storeId?: string
    activeTab?: StoreShopTab
}

export default async function StorePage({
    products,
    storeId,
    activeTab,
}: IPropsPage) {
    const t = await getTranslations()

    return (
        <div className={cn(activeTab !== 'store' && 'hidden')}>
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
