import ProductsList from '.'
import ContainerPrimary from '../containers/primary'
import Breadcrumb from '../breadcrumb'
import { Response } from '@/queries/types'
import { ResultPLP } from '@/queries/productList/getProductList'

interface ProductListPageProps {
    title?: string
    initialData?: Response<ResultPLP>
    breadcrumbData?: { title: string; url: string }[]
}
export default function ProductListPage ({ title, initialData, breadcrumbData }:ProductListPageProps) {
    const initialFilters = initialData?.result?.filters

    return (
        <ContainerPrimary className="relative flex flex-col lg:gap-8">
            <Breadcrumb
                className="col-span-12 my-2 lg:my-4"
                data={breadcrumbData ?? []}
            />
            <ProductsList description="" title={title} initialData={initialData} initialFilters={initialFilters} />
        </ContainerPrimary>
    )
}

