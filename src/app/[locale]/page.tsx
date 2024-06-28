import { useTranslations } from 'next-intl'
import { unstable_setRequestLocale } from 'next-intl/server'
import SliderLanding from '@/components/slider__landing'
import BannersTop from '@/components/banners__top'
import CarouselCategories from '@/components/carousel__categories'
import CarouselSparingSaving from '@/components/carousel__sparing-saving'
import CarouselSomeProducts from '@/components/carousel__some-products'
import CarouselTrendingProducts from '@/components/carousel__trending-products'
import BannersMiddle from '@/components/banners__middle'
import CarouselSkinCareProducts from '@/components/carousel__skincare-products'
import BannersBottom from '@/components/banners__bottom'
import CarouselCategoriesBottom from '@/components/carousel__categories-bottom'

type Props = {
    params: { locale: string }
}

export default function IndexPage({ params: { locale } }: Props) {
    // Enable static rendering
    unstable_setRequestLocale(locale)

    const t = useTranslations('IndexPage')

    return (
        <>
            <SliderLanding />
            <BannersTop />
            <CarouselCategories />
            <CarouselSparingSaving />
            <CarouselSomeProducts />
            <CarouselTrendingProducts />
            <BannersMiddle />
            <CarouselSkinCareProducts />
            <BannersBottom />
            <CarouselCategoriesBottom />
            <CarouselSomeProducts />
            <CarouselSparingSaving />
            <div className="py-20 lg:py-10" />
        </>
    )
}
