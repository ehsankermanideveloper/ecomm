import Breadcrumb from '@/components/breadcrumb'
import CapsOffToTheGrads, {
    data1,
    data2,
} from '@/components/categoryWidgets/CapsOffToTheGrads'
import ProductCarousel, {
    carouselData,
} from '@/components/categoryWidgets/productCarousel'

import CarouselCategories from '@/components/categoryWidgets/carousel__categories'
import NewTrending from '@/components/categoryWidgets/new&Trending'
import ProductInfo from '@/components/categoryWidgets/productInfo'
import ShopByPrice from '@/components/categoryWidgets/shopByPrice'
// import TopBanner from '@/components/categoryWidgets/topBanner'
import TopTechBrands from '@/components/categoryWidgets/topTechBrands'
import { getLocale } from 'next-intl/server'
import Header from '@/components/headers/header'
import ContainerPrimary from '@/components/containers/primary'

export default function Category(props) {
    const { params } = props
    const locale = getLocale()

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    return (
        <ContainerPrimary className="flex flex-col gap-4 px-6 pb-24 text-center">
            <Header mobile />
            <Breadcrumb className="mt-5 hidden lg:flex" data={breadcrumbData} />
            {/* <TopBanner /> */}
            <CarouselCategories />
            <NewTrending />
            <CapsOffToTheGrads title="Caps off to the grads" data={data1} />
            <ShopByPrice />
            <ProductCarousel title="Apple deals" products={carouselData} />
            <ProductInfo />
            <TopTechBrands />
            <CapsOffToTheGrads title="Explore more" data={data2} />
            <ProductCarousel
                title="Shop new arrivals"
                products={carouselData}
            />
        </ContainerPrimary>
    )
}
