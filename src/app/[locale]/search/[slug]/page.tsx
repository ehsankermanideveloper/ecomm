import ProductListPage from '@/components/productList/ProductListPage'
import { CategoryJsonLd } from '@/components/seo/CategoryJsonLd '
import { getCustomerCityIdFromServerCookies } from '@/feature/customerCity/cookie.server'
import { routing } from '@/i18n/routing'
import { altLang } from '@/lib/altLang'
import { getPathname } from '@/navigation'
import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'

interface ICategoryData {
    name: string
    slug: string
    description: string
    seoKeywords: string
    metaTitle: string | null
    metaDescription: string | null
    seoCanonicalTag: string | null
    seoIndex: boolean
    seoFollow: boolean
    image: {
        link: string
        altText: string | null
    }
}

const apiBase = process.env.NEXT_PUBLIC_API_URL
const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE || '20'

async function fetchCategory({
    locale,
    slug,
}: {
    slug: string
    locale: string
}): Promise<Response<ICategoryData> | undefined> {
    if (!slug) return
    return fetch(`${apiBase}/v1/categories/by-slug/${slug}`, {
        headers: {
            'Accept-Language': locale,
        },
        next: { revalidate: 600 },
    } as RequestInit).then((res) => res.json())
}

async function fetchInitialProducts({
    locale,
    slug,
    sortCityId,
}: {
    slug: string
    locale: string
    sortCityId?: string
}): Promise<Response<ResultPLP> | undefined> {
    if (!slug) return
    const effectiveSortCityId =
        sortCityId ?? getCustomerCityIdFromServerCookies()
    const sortCityParam = effectiveSortCityId
        ? `&sortCityId=${encodeURIComponent(effectiveSortCityId)}`
        : ''

    return fetch(
        `${apiBase}/v1/market/by-category/${slug}?size=${size}&offset=0${sortCityParam}`,
        {
            headers: {
                'Accept-Language': locale,
            },
            ...(effectiveSortCityId
                ? { cache: 'no-store' }
                : { next: { revalidate: 600 } }),
        } as RequestInit
    ).then((res) => res.json())
}


export async function generateMetadata({
    params,
}: {
    params: { slug: string; locale: string }
}) {
    const isProduction = process.env.NEXT_PUBLIC_ENV === 'production'

    const { slug, locale } = params

    const t = await getTranslations({ locale })

    const isDefaultLocale = locale === routing.defaultLocale

    const categoryData = await fetchCategory({
        slug: params.slug,
        locale: params?.locale,
    })
    const category = categoryData?.result
    if (!category) return notFound()

    const title = category?.metaTitle || `خرید ${category?.name} - چهارسوق`
    const description =
        category?.metaDescription ||
        `خرید آنلاین ${category?.name} در افغانستان با بهترین قیمت از چهارسوق. همین‌حالا ${category?.name} مدنظرتان را با پرداخت و تحویل درب منزل سفارش دهید.`

    const canonical = category?.seoCanonicalTag
        ? category.seoCanonicalTag
        : isDefaultLocale
          ? `/search/${slug}`
          : `/${locale}/search/${slug}`
    const follow = isProduction ? category?.seoFollow : false
    const index = isProduction ? category?.seoIndex : false
    const imageUrl = category?.image?.link || '/logo.svg'
    const keywords = category?.seoKeywords
        ? category.seoKeywords.split(',').map((k) => k.trim())
        : ['چهارسوق']

    return {
        title,
        description,
        alternates: {
            canonical,
            languages: altLang(`/search/${slug}`),
        },
        robots: { follow, index },
        openGraph: {
            type: 'website',
            locale: locale,
            url: canonical,
            siteName: t('websiteName'),
            title,
            description,
            images: [
                {
                    url: imageUrl,
                    width: 1042,
                    height: 1042,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [
                {
                    url: imageUrl,
                    width: 1042,
                    height: 1042,
                    alt: title,
                },
            ],
        },
        keywords,
    }
}

export default async function Page({
    params,
}: {
    params: { slug: string; locale: string }
}) {
    const t = await getTranslations()
    const { slug, locale } = params

    const category = await fetchCategory(params)
    const initialProducts = await fetchInitialProducts(params)

    if (!category?.result || !initialProducts?.result) {
        notFound()
    }

    const canonical = getPathname({
        locale,
        href: {
            pathname: `/search/[slug]`,
            params: { slug },
        },
    })

    const breadcrumbData =
        initialProducts?.result?.category?.hierarchyCategories?.map(
            (category) => ({
                title: category?.name,
                url: getPathname({
                    locale,
                    href: {
                        pathname: `/search/[slug]`,
                        params: { slug: category?.slug },
                    },
                }),
            })
        ) || []

    const baseUrl = 'https://4sough.com'

    const breadcrumb = breadcrumbData.map((b) => ({
        name: b.title,
        item: `${baseUrl}${b.url}`,
    }))

    return (
        <>
            <CategoryJsonLd
                title={category.result.name}
                description={category.result.metaDescription || ''}
                url={canonical}
                breadcrumb={breadcrumb}
                itemList={initialProducts?.result?.products?.map(
                    (product, index) => ({
                        position: index + 1,
                        url:
                            baseUrl +
                            getPathname({
                                locale,
                                href: {
                                    pathname: `/product/[slug]`,
                                    params: { slug: product.slug },
                                },
                            }),
                    })
                )}
                numberOfItems={initialProducts?.result?.products?.length || 0}
            />
            <ProductListPage
                title={category?.result?.name}
                initialData={initialProducts}
                breadcrumbData={breadcrumbData}
            />
        </>
    )
}
