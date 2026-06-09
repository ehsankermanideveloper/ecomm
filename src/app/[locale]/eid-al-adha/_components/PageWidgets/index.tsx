import CarouselCategories from '@/components/carousels/categories'
import CarouselProducts from '@/components/carousels/products'
import AccountDeletionPanel from '@/components/dashboard/deleteAccount/AccountDeletionPanel'
import HeroCarouselLoading from '@/components/homePageWidgets/heroCarousel/HeroCarouselLoading'
import { ServicesWidgetSkeleton } from '@/components/homePageWidgets/Services'
import SpacialDiscounts from '@/components/homePageWidgets/SpacialDiscounts'
import type { ProductPLP } from '@/queries/productList/getProductList'
import dynamic from 'next/dynamic'
import type {
    DiscountedProduct,
    FestivalWidgetTypeName,
    FestivalWidgets,
    FestivalWidgetsList,
    ViewAll,
} from '../../_api/type'
import {
    catsWidget,
    dealToPLP,
    widgetBanners,
} from '../../_lib/festivalWidgetMappers'

const HeroCarousel = dynamic(
    () => import('@/components/homePageWidgets/heroCarousel/HeroCarousel'),
    {
        ssr: true,
        loading: () => <HeroCarouselLoading slides={[]} />,
    }
)

const ServicesWidget = dynamic(
    () => import('@/components/homePageWidgets/Services'),
    {
        ssr: true,
        loading: () => <ServicesWidgetSkeleton />,
    }
)

const ShowStaticBanner = dynamic(
    () => import('@/components/homePageWidgets/ShowStaticBanner'),
    {
        ssr: true,
    }
)

type PageWidgetsProps = {
    /** ویجت‌های صفحه فستیوال از API (`result`). */
    data: FestivalWidgetsList
    className?: string
}

function dealsToPLP(products: readonly DiscountedProduct[]): ProductPLP[] {
    return products.map(dealToPLP)
}

function viewAllHref(viewAll: ViewAll) {
    return viewAll.exist && viewAll.url ? viewAll.url : undefined
}

function widgetKey(typeName: FestivalWidgetTypeName, index: number) {
    return `${typeName}-${index}`
}

function renderDeals(
    widget: Extract<FestivalWidgets, { typeName: 'DISCOUNTED_PRODUCTS' }>,
    index: number
) {
    return (
        <SpacialDiscounts
            key={widgetKey(widget.typeName, index)}
            title={widget.title}
            href={viewAllHref(widget.viewAll)}
            data={dealsToPLP(widget.data)}
        />
    )
}

function renderDealCarousel(
    widget: Extract<
        FestivalWidgets,
        { typeName: 'DISCOUNTED_CATEGORY_PRODUCTS' }
    >,
    index: number
) {
    return (
        <CarouselProducts
            key={widgetKey(widget.typeName, index)}
            title={widget.title}
            viewAll={{
                url: widget.viewAll.url ?? '',
                exist: widget.viewAll.exist,
            }}
            data={dealsToPLP(widget.data)}
        />
    )
}

function renderDiscCategories(
    widget: Extract<FestivalWidgets, { typeName: 'DISCOUNTED_CATEGORIES' }>,
    index: number
) {
    return (
        <CarouselCategories
            key={widgetKey(widget.typeName, index)}
            title={widget.title}
            data={catsWidget(widget)}
            query="discounted=true"
            TagTitleCart="h3"
        />
    )
}

function renderServices(
    widget: Extract<FestivalWidgets, { typeName: 'SERVICE_BANNERS' }>,
    index: number
) {
    return (
        <ServicesWidget
            key={widgetKey(widget.typeName, index)}
            title={widget.title}
            data={widgetBanners(widget)}
        />
    )
}

function renderHero(
    widget: Extract<FestivalWidgets, { typeName: 'FESTIVAL_HERO_BANNERS' }>,
    index: number
) {
    return (
        <HeroCarousel
            key={widgetKey(widget.typeName, index)}
            slides={widgetBanners(widget)}
            showNav={false}
        />
    )
}

function renderMiddle(
    widget: Extract<FestivalWidgets, { typeName: 'FESTIVAL_MIDDLE_BANNERS' }>,
    index: number
) {
    const first = widgetBanners(widget)?.[0]

    return (
        <ShowStaticBanner
            key={widgetKey(widget.typeName, index)}
            href={first?.data.href ?? ''}
            img={first?.data.img.desktop.file.link ?? ''}
            imgMobile={first?.data.img.mobile.file.link ?? ''}
        />
    )
}

function renderItem(widget: FestivalWidgets, index: number) {
    switch (widget.typeName) {
        case 'DISCOUNTED_PRODUCTS':
            return renderDeals(widget, index)
        case 'DISCOUNTED_CATEGORY_PRODUCTS':
            return renderDealCarousel(widget, index)
        case 'DISCOUNTED_CATEGORIES':
            return renderDiscCategories(widget, index)
        case 'SERVICE_BANNERS':
            return renderServices(widget, index)
        case 'FESTIVAL_HERO_BANNERS':
            return renderHero(widget, index)
        case 'FESTIVAL_MIDDLE_BANNERS':
            return renderMiddle(widget, index)
        default:
            return null
    }
}

export default function PageWidgets({ data, className }: PageWidgetsProps) {
    return (
        <div
            id="landing-main"
            className={`mt-5 space-y-5 lg:mt-8 lg:space-y-10 ${className ?? ''}`}
        >
            <AccountDeletionPanel />
            {data.map(renderItem)}
        </div>
    )
}
