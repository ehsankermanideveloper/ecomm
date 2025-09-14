'use client'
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

import ContainerPrimary from '@/components/containers/primary'
import dynamic from 'next/dynamic'
import useResponsive from '@/lib/useResponsive'

export default function CategoryWeb() {
    const { isDesktop } = useResponsive()
    const Header = dynamic(() => import('@/components/headers/header'))

    return (
        isDesktop && (
            <ContainerPrimary className="flex flex-col gap-4 px-6 pb-24 text-center">
                {/* <Header mobile /> */}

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
    )
}
