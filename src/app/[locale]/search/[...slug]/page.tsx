import Breadcrumb from '@/components/breadcrumb'
import Header from '@/components/header'
import ProductsList, { products } from '@/components/productList'
import TopBanner from '@/components/productList/topBanner'
import TopCarousel, {
    topCarouselData,
} from '@/components/productList/topCarousel'
import type { FC } from 'react'

interface CategoryPageProps {
    params: any
}

const ProductListPage: FC<CategoryPageProps> = ({
    params,
}: CategoryPageProps) => {
    console.log({ params })

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-8">
              <Header mobile />
            <Breadcrumb className="mt-5 hidden lg:flex" data={breadcrumbData} />
            <TopBanner />
            <TopCarousel className="hidden lg:inline" items={topCarouselData} />
            <ProductsList {...products} />
        </div>
    )
}
export default ProductListPage
