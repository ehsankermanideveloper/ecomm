import Breadcrumb from '@/components/breadcrumb'
import Header from '@/components/header'
import ProductsList, { products } from '@/components/productList'
import TopBanner from '@/components/productList/topBanner'
import TopCarousel, {
    topCarouselData,
} from '@/components/productList/topCarousel'
import { getProductList } from '@/queries/productList/getProductList'

export const revalidate = 3600

interface CategoryPageProps {
    params: any
}

export default async function ProductListPage({ params }: CategoryPageProps) {
    const slug = params.slug[0]
    const query = ''
    const data = await getProductList({ query, slug })

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    const filters = (await data?.result?.filters) ?? []
    const products = (await data?.result?.products) ?? []
    const sort = data?.result?.sort ?? []
    const sortOptions = data?.result?.sortOptions ?? []

    console.log({ data: data.result, filters, products })

    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-8">
            <Header mobile />
            <Breadcrumb className="mt-5 hidden lg:flex" data={breadcrumbData} />
            <TopBanner />
            <TopCarousel className="hidden lg:inline" items={topCarouselData} />
            <ProductsList
                description=""
                filters={data?.result?.filters ?? []}
                products={products}
                title=""
            />
        </div>
    )
}
