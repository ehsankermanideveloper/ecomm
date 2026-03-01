import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import dynamic from 'next/dynamic'
import ProductsList from '.'
import Breadcrumb from '../breadcrumb'
import ContainerPrimary from '../containers/primary'
import ExpandableContent from '../homePageWidgets/aboutHome/ExpandableContent'
import { BreadcrumbSSR } from '../breadcrumb/BreadcrumbSSR'
const TextEditor = dynamic(() => import('../textEditor/TextEditor'), {
    ssr: true,
})

interface ProductListPageProps {
    title?: string
    initialData?: Response<ResultPLP>
    breadcrumbData?: { title: string; url: string }[]
}
export default function ProductListPage({
    title,
    initialData,
    breadcrumbData,
}: ProductListPageProps) {
    const initialFilters = initialData?.result?.filters

    const categoryDescription = initialData?.result?.category?.description

    return (
        <>
            <BreadcrumbSSR data={breadcrumbData ?? []} />
            <ContainerPrimary className="relative flex flex-col lg:gap-8">
                <Breadcrumb
                    className="col-span-12 my-2 lg:my-4"
                    data={breadcrumbData ?? []}
                />
                <ProductsList
                    description=""
                    title={title}
                    initialData={initialData}
                    initialFilters={initialFilters}
                />
            </ContainerPrimary>
            {categoryDescription && (
                <ExpandableContent
                    html={categoryDescription}
                    className="bg-none!"
                />
            )}
        </>
    )
}
