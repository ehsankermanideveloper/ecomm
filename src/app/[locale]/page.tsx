import BannersBottom from '@/components/banners/bottom'
import CarouselCategories from '@/components/carousels/categories'
import CarouselProducts from '@/components/carousels/products'
import CategoriesPromotionalStaticBanner from '@/components/homePageWidgets/CategoriesPromotionalStaticBanner'
import FaqSection from '@/components/homePageWidgets/FaqSection'
import HeroCarousel from '@/components/homePageWidgets/HeroCarousel'
import ShopByBrand, { Brand } from '@/components/homePageWidgets/ShopByBrand'
import ShowProductsByGrid from '@/components/homePageWidgets/ShowProductsByGrid'
import ShowStaticBanner from '@/components/homePageWidgets/ShowStaticBanner'
import SpacialDiscounts from '@/components/homePageWidgets/SpacialDiscounts'

import getWidgetsData from '@/queries/widgets/getWidgetsData'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
    return {
        title: 'خرید آنلاین در افغانستان | فروشگاه چهار سوق با پرداخت درب منزل',
        description:
            'فروشگاه اینترنتی چهار سوق، مرجع خرید آنلاین در افغانستان. انواع لوازم خانگی، پوشاک، مواد غذایی و الکترونیک با تحویل سریع و پرداخت در محل. ✅برای خرید کلیک کنید.',
    }
}

export default async function IndexPage({
    params: { locale },
}: {
    params: { locale: string }
}) {
    const widgets = await getWidgetsData({ locale })

    const {
        alwaysNeededInHome,
        featuredThisWeek,
        latestInChaharSough,
        productCategoryWidget,
        hotProductTorToday,
        hotProductsOfTheWeek,
    } = widgets

    const brandsData: Brand[] = [
        {
            id: '23d24986-dff2-4d5f-9205-603cbe86c126',
            createdAt: '2025-08-25T13:37:09.234+03:30',
            name: 'test100126',
            slug: 'eb-test1001',
            title: 'test100126',
            description: 'test1001',
            code: '1080',
            status: 1,
            totalSales: {
                fixed: {
                    value: 0,
                    currency: {
                        name: 'Afghanistan fiat currency',
                        symbol: '؋',
                    },
                },
            },
            totalProductsCount: 0,
            logo: {
                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2025/8/25/05d2cb78-ac21-44bd-89c8-70ed87d4445f.svg+xml',
            },
            author: {
                id: 'd8c5d5e6-0334-41cb-bb84-1c3600e3fb1f',
                firstName: 'احمد فرزاد  ',
                lastName: 'امیری',
            },
            brandCategoriesCount: 3,
        },
        {
            id: '79b0008b-2be6-4457-834c-3b35eac531bc',
            createdAt: '2025-08-18T10:11:26.224+03:30',
            name: 'test1',
            slug: null,
            title: 'test1',
            description: 'asdasdasd',
            code: '1079',
            status: 1,
            totalSales: {
                fixed: {
                    value: 0,
                    currency: {
                        name: 'Afghanistan fiat currency',
                        symbol: '؋',
                    },
                },
            },
            totalProductsCount: 3,
            logo: {
                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2025/8/18/ff0118a7-c24f-459a-ad63-3afab2ebf61f.png',
            },
            author: {
                id: 'd8c5d5e6-0334-41cb-bb84-1c3600e3fb1f',
                firstName: 'احمد فرزاد  ',
                lastName: 'امیری',
            },
            brandCategoriesCount: 8,
        },
        {
            id: 'cf35c9a7-0f22-48d5-9725-b7d0bfdd2548',
            createdAt: '2025-08-15T23:47:41.409+03:30',
            name: 'برند تست1fsdfdsf',
            slug: null,
            title: 'برند تست1fsdfdsf',
            description: 'تست شدfdsfsd',
            code: '1078',
            status: 1,
            totalSales: {
                fixed: {
                    value: 0,
                    currency: {
                        name: 'Afghanistan fiat currency',
                        symbol: '؋',
                    },
                },
            },
            totalProductsCount: 1,
            logo: {
                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2025/8/15/763cf4cb-8fd8-4b76-8607-8a3b12fc031d.jpeg',
            },
            author: {
                id: 'd8c5d5e6-0334-41cb-bb84-1c3600e3fb1f',
                firstName: 'احمد فرزاد  ',
                lastName: 'امیری',
            },
            brandCategoriesCount: 5,
        },
        {
            id: '32ebad10-51ac-4c87-abd6-10b891bd8069',
            createdAt: '2025-08-15T20:41:28.387+03:30',
            name: 'test11',
            slug: null,
            title: 'test11',
            description: 'hello',
            code: '1077',
            status: 1,
            totalSales: {
                fixed: {
                    value: 0,
                    currency: {
                        name: 'Afghanistan fiat currency',
                        symbol: '؋',
                    },
                },
            },
            totalProductsCount: 0,
            logo: {
                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2025/8/15/a2fa5484-f67c-4d98-a1e4-4c440ac07f80.jpeg',
            },
            author: {
                id: 'd8c5d5e6-0334-41cb-bb84-1c3600e3fb1f',
                firstName: 'احمد فرزاد  ',
                lastName: 'امیری',
            },
            brandCategoriesCount: 0,
        },
        {
            id: '3c77cdc7-b506-4808-b9a2-d899b44e37f1',
            createdAt: '2025-08-15T19:00:38.319+03:30',
            name: 'dfgsdg',
            slug: null,
            title: 'dfgsdg',
            description: 'fsdfgsdf',
            code: '1076',
            status: 1,
            totalSales: {
                fixed: {
                    value: 0,
                    currency: {
                        name: 'Afghanistan fiat currency',
                        symbol: '؋',
                    },
                },
            },
            totalProductsCount: 0,
            logo: {
                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2025/8/15/e86bcf54-15da-423d-b1d6-59158a6b0aba.jpeg',
            },
            author: {
                id: 'd8c5d5e6-0334-41cb-bb84-1c3600e3fb1f',
                firstName: 'احمد فرزاد  ',
                lastName: 'امیری',
            },
            brandCategoriesCount: 1,
        },
        {
            id: 'dc8a9c5a-0d33-4306-9d06-f9ba50914a72',
            createdAt: '2025-08-15T17:37:24.470+03:30',
            name: 'asdasdasd',
            slug: null,
            title: 'asdasdasd',
            description: 'sdfsdfsdfsdf',
            code: '1075',
            status: 1,
            totalSales: {
                fixed: {
                    value: 0,
                    currency: {
                        name: 'Afghanistan fiat currency',
                        symbol: '؋',
                    },
                },
            },
            totalProductsCount: 0,
            logo: {
                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2025/8/15/cbaf9019-33c8-428b-9c3a-ce93e7306282.jpeg',
            },
            author: {
                id: 'd8c5d5e6-0334-41cb-bb84-1c3600e3fb1f',
                firstName: 'احمد فرزاد  ',
                lastName: 'امیری',
            },
            brandCategoriesCount: 0,
        },
        {
            id: 'c69a03aa-3e35-4179-ac50-ea6d62d8b0e1',
            createdAt: '2025-07-22T14:26:50.654+03:30',
            name: 'سالیان',
            slug: null,
            title: 'سالیان',
            description: 'سالیان',
            code: '1074',
            status: 1,
            totalSales: {
                fixed: {
                    value: 0,
                    currency: {
                        name: 'Afghanistan fiat currency',
                        symbol: '؋',
                    },
                },
            },
            totalProductsCount: 2,
            logo: {
                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2025/7/22/625ab554-d4a4-4fe2-b6a5-7c3ce361256f.webp',
            },
            author: {
                id: '4e691610-ba6d-4aaf-ad5b-dd64d42f97b6',
                firstName: 'احسان',
                lastName: 'کرمانی',
            },
            brandCategoriesCount: 2,
        },
        {
            id: '894093e5-8227-4ef7-abe1-58cdeb205cd8',
            createdAt: '2025-06-17T15:37:03.073+03:30',
            name: 'شیما',
            slug: null,
            title: 'شیما',
            description: 'شیما',
            code: '1073',
            status: 1,
            totalSales: {
                fixed: {
                    value: 2200,
                    currency: {
                        name: 'Afghanistan fiat currency',
                        symbol: '؋',
                    },
                },
            },
            totalProductsCount: 6,
            logo: {
                link: 'https://ecomm-api.liara.run/api/v1/storages/public/?fileKey=markets/2025/6/17/0761e18e-9c47-45e5-9ea8-4b9ae9641e11.jpeg',
            },
            author: {
                id: 'd8c5d5e6-0334-41cb-bb84-1c3600e3fb1f',
                firstName: 'احمد فرزاد  ',
                lastName: 'امیری',
            },
            brandCategoriesCount: 2,
        },
        {
            id: '84943b5e-3422-4872-beae-f01f5a65eb56',
            createdAt: '2025-03-24T19:36:26.141+03:30',
            name: 'رستم',
            slug: null,
            title: 'رستم',
            description: 'رستم',
            code: '1072',
            status: 1,
            totalSales: {
                fixed: {
                    value: 0,
                    currency: {
                        name: 'Afghanistan fiat currency',
                        symbol: '؋',
                    },
                },
            },
            totalProductsCount: 0,
            logo: {
                link: 'https://api.bsla.shop/api/v1/storages/public/?fileKey=markets/2025/3/24/40e5466b-9c2f-4834-981c-6d7ec812085f.jpeg',
            },
            author: {
                id: 'd8c5d5e6-0334-41cb-bb84-1c3600e3fb1f',
                firstName: 'احمد فرزاد  ',
                lastName: 'امیری',
            },
            brandCategoriesCount: 1,
        },
        {
            id: 'cf546431-c937-4a31-8edb-36b70156cc4a',
            createdAt: '2025-03-24T19:29:08.563+03:30',
            name: 'انبیاء خان مارکه',
            slug: null,
            title: 'انبیاء خان مارکه',
            description: 'انبیاء خان مارکه برنج',
            code: '1071',
            status: 1,
            totalSales: {
                fixed: {
                    value: 0,
                    currency: {
                        name: 'Afghanistan fiat currency',
                        symbol: '؋',
                    },
                },
            },
            totalProductsCount: 0,
            logo: {
                link: 'https://api.bsla.shop/api/v1/storages/public/?fileKey=markets/2025/3/24/4457e39e-ace5-4af2-8aff-f51bcb2b343a.jpeg',
            },
            author: {
                id: 'd8c5d5e6-0334-41cb-bb84-1c3600e3fb1f',
                firstName: 'احمد فرزاد  ',
                lastName: 'امیری',
            },
            brandCategoriesCount: 3,
        },
    ]

    return (
        <>
            <HeroCarousel
                className="mt-5"
                slidesMobile={[
                    { img: 'widgets-carousel/m1.webp' },
                    { img: 'widgets-carousel/m2.webp' },
                    { img: 'widgets-carousel/m3.webp' },
                    { img: 'widgets-carousel/m4.webp' },
                    { img: 'widgets-carousel/m5.webp' },
                ]}
                slides={[
                    { img: 'widgets-carousel/1.webp' },
                    { img: 'widgets-carousel/2.webp' },
                    { img: 'widgets-carousel/3.webp' },
                    { img: 'widgets-carousel/4.webp' },
                    { img: 'widgets-carousel/5.webp' },
                    { img: 'widgets-carousel/6.webp' },
                    { img: 'widgets-carousel/7.webp' },
                    { img: 'widgets-carousel/8.webp' },
                    { img: 'widgets-carousel/9.webp' },
                    { img: 'widgets-carousel/10.webp' },
                    { img: 'widgets-carousel/11.webp' },
                    { img: 'widgets-carousel/12.webp' },
                    { img: 'widgets-carousel/13.webp' },
                ]}
            />
            <FaqSection
                className="my-10"
                slides={[
                    { img: 'widgets-FAQ/1.svg' },
                    { img: 'widgets-FAQ/2.svg' },
                    { img: 'widgets-FAQ/3.svg' },
                    { img: 'widgets-FAQ/4.svg' },
                    { img: 'widgets-FAQ/5.svg' },
                ]}
            />
            {productCategoryWidget && (
                <CarouselCategories
                    title=" خرید بر اساس دسته بندی اجناس"
                    data={productCategoryWidget}
                    className="my-5"
                />
            )}

            <SpacialDiscounts
                className=""
                data={latestInChaharSough?.data ?? []}
            />
            <ShowStaticBanner
                img={'/widgets-showStaticBanner/1.webp'}
                imgMobile={'/widgets-showStaticBanner/1m.webp'}
                className="my-5"
            />

            <CategoriesPromotionalStaticBanner
                title=" دسته‌بندی‌های محبوب لوازم آرایشی و مراقبت پوست"
                className="my-10"
                data={[
                    { img: '/widgets-categoryPromotionalBanner/1.webp' },
                    { img: '/widgets-categoryPromotionalBanner/2.webp' },
                    { img: '/widgets-categoryPromotionalBanner/3.webp' },
                    { img: '/widgets-categoryPromotionalBanner/4.webp' },
                ]}
            />
            <ShopByBrand
            title={'محبوب‌ترین برندها'}
                data={[
                    {
                        logo: {
                            link: '/widgets-shopByBrand/1.svg',
                        },
                    },
                    {
                        logo: {
                            link: '/widgets-shopByBrand/2.svg',
                        },
                    },
                    {
                        logo: {
                            link: '/widgets-shopByBrand/3.svg',
                        },
                    },
                    {
                        logo: {
                            link: '/widgets-shopByBrand/4.svg',
                        },
                    },
                    {
                        logo: {
                            link: '/widgets-shopByBrand/5.svg',
                        },
                    },
                    {
                        logo: {
                            link: '/widgets-shopByBrand/6.svg',
                        },
                    },
                    {
                        logo: {
                            link: '/widgets-shopByBrand/7.svg',
                        },
                    },
                ]}
            />

            {hotProductsOfTheWeek && (
                <ShowProductsByGrid
                    className="my-5"
                    {...hotProductsOfTheWeek}
                />
            )}
            {hotProductTorToday && (
                <ShowProductsByGrid className="my-5" {...hotProductTorToday} />
            )}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselTrendingProducts /> */}

            {/* <BannersMiddle /> */}
            {/* {featuredThisWeek && (
                <CarouselProducts {...featuredThisWeek} className="mt-6" />
            )} */}

            {/* {alwaysNeededInHome && <CarouselProducts {...alwaysNeededInHome} />} */}

            <BannersBottom />
            {/* <CarouselCategoriesBottom /> */}

            {/* <CarouselSomeProducts /> */}
            {/* <CarouselSparingSaving /> */}

            <div className="py-5 lg:py-10" />
        </>
    )
}
