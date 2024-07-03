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
import TopBanner from '@/components/categoryWidgets/topBaner'
import TopTechBrands from '@/components/categoryWidgets/topTechBrands'
import { getLocale } from 'next-intl/server'

export default function Category(props) {
    const { params } = props
    const locale = getLocale()

    const breadcrumbData = [
        { title: 'Sub page', url: '/category/saving-3/kkkk' },
        { title: 'Sub page', url: '/product/saving-3/kkkk' },
    ]

    return (
        <div className="mx-auto flex w-full max-w-[1312px] flex-col gap-9 px-6 pb-24 text-center">
            <Breadcrumb className="hidden lg:flex mt-5" data={breadcrumbData} />
            <TopBanner />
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

            {/* {params.slug.map((item) => (
                <p key={item}>{decodeURI(item)}</p>
            ))}
            <p>{locale}</p> */}
        </div>
    )
}
