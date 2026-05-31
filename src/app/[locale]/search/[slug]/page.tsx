// app/[locale]/search/[slug]/page.tsx

import { BreadcrumbItem } from '@/components/breadcrumb';
import ProductListPage from '@/components/productList/ProductListPage';
import { CategoryJsonLd } from '@/components/seo/CategoryJsonLd ';
import { getCustomerCityIdFromServerCookies } from '@/feature/customerCity/cookie.server';
import { routing } from '@/i18n/routing';
import { altLang } from '@/lib/altLang';
import { getPathname } from '@/navigation';
import { ResultPLP } from '@/queries/productList/getProductList';
import { Response } from '@/queries/types';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

export const revalidate = 24 * 60 * 60 // ISR فعال برای کل صفحه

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
    return fetch(`${apiBase}/v1/categories/by-slug/${slug}`, {
        // headers: { 'Accept-Language': locale },
        next: { revalidate: 24 * 60 * 60 },
    }).then((r) => r.json())
}

async function fetchInitialProducts({
    locale,
    slug,
    sortCityId,
    discounted,
}: {
    slug: string
    locale: string
    sortCityId?: string
    discounted?: 'true'
}): Promise<Response<ResultPLP> | undefined> {
    if (!slug) return
    const effectiveSortCityId =
        sortCityId ?? getCustomerCityIdFromServerCookies()
    const sortCityParam = effectiveSortCityId
        ? `&sortCityId=${encodeURIComponent(effectiveSortCityId)}`
        : ''

    const sortDiscountedParam = discounted
        ? `&discounted=${encodeURIComponent(discounted)}`
        : ''
    return fetch(
        `${apiBase}/v1/market/by-category/${slug}?size=${size}&offset=0${sortCityParam}${sortDiscountedParam}`,
        {
            headers: { 'Accept-Language': locale },
            next: { revalidate: 24 * 60 * 60 },
        }
    ).then((r) => r.json())
}

/* --------------------------------------------------
   ساخت استاتیک مسیرها با تمام کتگوری‌ها
-------------------------------------------------- */

export async function generateStaticParams() {
    const apiBase = process.env.NEXT_PUBLIC_API_URL

    try {
        const res = await fetch(`${apiBase}/v1/categories?offset=0&size=500`, {
            cache: 'no-store',
        })

        if (!res.ok) {
            console.error('❌ categories API failed in build')
            return [] // مهم
        }

        const data = await res.json()

        if (!data?.result) {
            console.error('❌ categories result is empty')
            return []
        }

        return data.result.flatMap((cat: any) => [
            { slug: cat.slug, locale: 'fa' },
            { slug: cat.slug, locale: 'en' },
        ])
    } catch (err) {
        console.error('❌ generateStaticParams error:', err)
        return [] // مهم
    }
}

/* --------------------------------------------------
   متادیتا
-------------------------------------------------- */

export async function generateMetadata({
    params,
}: {
    params: { slug: string; locale: string }
}) {
    const { slug, locale } = params
    const isProduction = process.env.NEXT_PUBLIC_ENV === 'production'
    const t = await getTranslations({ locale })

    const categoryData = await fetchCategory(params)
    const category = categoryData?.result
    if (!category) return notFound()

    const title = category.metaTitle || `خرید ${category.name} - چهارسوق`
    const description =
        category.metaDescription ||
        `خرید آنلاین ${category.name} در افغانستان با بهترین قیمت از چهارسوق.`

    const canonical = category.seoCanonicalTag
        ? category.seoCanonicalTag
        : locale === routing.defaultLocale
          ? `/search/${slug}`
          : `/${locale}/search/${slug}`

    const keywords = category.seoKeywords
        ? category.seoKeywords.split(',').map((k) => k.trim())
        : ['چهارسوق']

    return {
        title,
        description,
        alternates: {
            canonical,
            languages: altLang(`/search/${slug}`),
        },
        robots: {
            follow: isProduction ? category.seoFollow : false,
            index: isProduction ? category.seoIndex : false,
        },
        openGraph: {
            type: 'website',
            url: canonical,
            title,
            description,
            locale,
            siteName: t('websiteName'),
            images: [
                {
                    url: category.image?.link || '/logo.svg',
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
                    url: category.image?.link || '/logo.svg',
                    width: 1042,
                    height: 1042,
                    alt: title,
                },
            ],
        },
        keywords,
    }
}

/* --------------------------------------------------
   صفحه اصلی PLP
-------------------------------------------------- */

export default async function Page({
    params,
    searchParams,
}: {
    params: { slug: string; locale: string }
    searchParams: { discounted?: string }
}) {
    const t = await getTranslations()
    const { slug, locale } = params

    const categoryData = await fetchCategory(params)
    const initialProducts = await fetchInitialProducts({
        ...params,
        discounted: searchParams.discounted === 'true' ? 'true' : undefined,
    })

    if (!categoryData?.result || !initialProducts?.result) {
        return notFound()
    }

    const canonical = getPathname({
        locale,
        href: { pathname: `/search/[slug]`, params: { slug } },
    })

    const hierarchyCategories =
        initialProducts?.result?.category?.hierarchyCategories || []

    const breadcrumbData: BreadcrumbItem[] = hierarchyCategories.map((cat) => ({
        title: cat.name,
        href: {
            pathname: '/search/[slug]',
            params: {
                slug: cat.slug,
            },
        },
    }))

    const baseUrl = 'https://4sough.com'

    const breadcrumb = hierarchyCategories.map((cat) => ({
        name: cat.name,
        item: `${baseUrl}${getPathname({
            locale,
            href: {
                pathname: '/search/[slug]',
                params: {
                    slug: cat.slug,
                },
            },
        })}`,
    }))

    return (
        <>
            <CategoryJsonLd
                title={categoryData.result.name}
                description={categoryData.result.metaDescription || ''}
                url={canonical}
                breadcrumb={breadcrumb}
                itemList={initialProducts.result.products.map(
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
                numberOfItems={initialProducts.result.products.length || 0}
            />

            <ProductListPage
                title={categoryData.result.name}
                initialData={initialProducts}
                breadcrumbData={breadcrumbData}
            />
        </>
    )
}
