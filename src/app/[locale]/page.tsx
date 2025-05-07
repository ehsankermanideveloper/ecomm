import BannersBottom from '@/components/banners/bottom'
import BannersMiddle from '@/components/banners/middle'
import BannersTop from '@/components/banners/top'
import CarouselCategories from '@/components/carousels/categories'
import CarouselProducts from '@/components/carousels/products'
import SliderLanding from '@/components/sliders/landing'
import getWidgetsData from '@/queries/widgets/getWidgetsData'
import dynamic from 'next/dynamic'

export default async function IndexPage({
    params: { locale },
}: {
    params: { locale: string }
}) {
    const {
        mostPopularProductsWidget,
        mostSoldProductsWidget,
        mostViewedProductsWidget,
        productCategoryWidget,
    } = await getWidgetsData({ locale })

    const Header = dynamic(() => import('@/components/headers/header'))



    return (
        <>
            <Header mobile mobileMenu/>
            <SliderLanding />
            <BannersTop />
            {productCategoryWidget&&<CarouselCategories data={productCategoryWidget} />}

           {mostPopularProductsWidget&& <CarouselProducts {...mostPopularProductsWidget} />}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselTrendingProducts /> */}

            <BannersMiddle />
           {mostViewedProductsWidget&& <CarouselProducts {...mostViewedProductsWidget} className="mt-6" />}

           {mostSoldProductsWidget&& <CarouselProducts {...mostSoldProductsWidget} />}

            <BannersBottom />
            {/* <CarouselCategoriesBottom /> */}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselSparingSaving /> */}

            <div className="py-5 lg:py-10" />
        </>
    )
}
