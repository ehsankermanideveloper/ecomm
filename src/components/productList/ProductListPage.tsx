import Breadcrumb, { type BreadcrumbItem } from '../breadcrumb'
import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import ProductsList from '.'
import ContainerPrimary from '../containers/primary'
import ExpandableContent from '../homePageWidgets/aboutHome/ExpandableContent'
import { ICategoryData } from '@/app/[locale]/search/[slug]/page'

interface ProductListPageProps {
    title?: string
    initialData?: Response<ResultPLP>
    breadcrumbData?: BreadcrumbItem[]
    categoryData?: ICategoryData
}

export default function ProductListPage({
    title,
    initialData,
    breadcrumbData = [],
    categoryData,
}: ProductListPageProps) {
    const initialFilters = initialData?.result?.filters
    const categoryDescription = initialData?.result?.category?.description

    return (
        <>
            <ContainerPrimary className="relative flex flex-col lg:gap-8">
                <Breadcrumb
                    className="col-span-12 my-2 lg:my-4"
                    data={breadcrumbData}
                />

                <ProductsList
                    description=""
                    title={title}
                    initialData={initialData}
                    initialFilters={initialFilters}
                />
            </ContainerPrimary>

            {categoryData?.description ? (
                <ExpandableContent
                    html={categoryData?.description}
                    className="bg-none!"
                />
            ) : null}
        </>
    )
}
