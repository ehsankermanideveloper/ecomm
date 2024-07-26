import BannersBottom from '@/components/banners__bottom'
import BannersMiddle from '@/components/banners__middle'
import BannersTop from '@/components/banners__top'
import CarouselCategories from '@/components/carousel__categories'
import CarouselCategoriesBottom from '@/components/carousel__categories-bottom'
import CarouselSkinCareProducts from '@/components/carousel__skincare-products'
import CarouselSomeProducts from '@/components/carousel__some-products'
import CarouselSparingSaving from '@/components/carousel__sparing-saving'
import CarouselTrendingProducts from '@/components/carousel__trending-products'
import Header from '@/components/header'
import SliderLanding from '@/components/slider__landing'
import { useTranslations } from 'next-intl'
import { unstable_setRequestLocale } from 'next-intl/server'

type Props = {
    params: { locale: string }
}

export default function IndexPage({ params: { locale } }: Props) {
    // Enable static rendering
    unstable_setRequestLocale(locale)

    const t = useTranslations('IndexPage')

    console.log({ t })

    return (
        <>
            <Header mobile mobileMenu />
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
