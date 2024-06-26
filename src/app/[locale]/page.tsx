import { useTranslations } from 'next-intl'
import { unstable_setRequestLocale } from 'next-intl/server'
import SliderLanding from '@/components/slider.landing'
import BannersTop from '@/components/banners.top'
import PageLayout from '@/components/PageLayout'
import CarouselCategories from '@/components/carousel.categories'
import CarouselSparingSaving from '@/components/carousel.sparing.saving'
import CarouselSomeProducts from '@/components/carousel.some.products'
import CarouselTrendingProducts from '@/components/carousel.trending.products'
import BannersMiddle from '@/components/banners.middle'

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
        </>
    )
}
