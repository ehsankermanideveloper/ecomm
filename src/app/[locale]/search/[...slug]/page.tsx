import Breadcrumb from '@/components/breadcrumb'
import Header from '@/components/headers/header'
import ProductsList from '@/components/productList'
import TopBanner from '@/components/productList/topBanner'
import TopCarousel, {
    topCarouselData,
} from '@/components/productList/topCarousel'

export const revalidate = 3600

interface CategoryPageProps {
    params: any
    searchParams: { [key: string]: string | undefined }
}

export default async function ProductListPage({
    params,
    searchParams,
}: CategoryPageProps) {
    const slug = params.slug[0]

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-8">
            <Header mobile />
            <Breadcrumb className="mt-5 hidden lg:flex " data={breadcrumbData} />
            <TopBanner />
            <TopCarousel className="hidden lg:inline" items={topCarouselData} />
            <ProductsList slug={slug} description="" title="" />
        </div>
    )
}
