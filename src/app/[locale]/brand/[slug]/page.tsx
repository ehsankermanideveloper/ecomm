import { BreadcrumbItem } from '@/components/breadcrumb'
import { CategoryJsonLd } from '@/components/seo/CategoryJsonLd '
import ContainerPrimary from '@/components/containers/primary'
import { getCustomerCityIdFromServerCookies } from '@/feature/customerCity/cookie.server'
import { routing } from '@/i18n/routing'
import { altLang } from '@/lib/altLang'
import { encodeSlugForApi, normalizeRouteSlug } from '@/lib/normalizeRouteSlug'
import { getPathname } from '@/navigation'
import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import BrandPage from '../_components/brandPage/index'

export const revalidate = 24 * 60 * 60

interface IBrandData {
    name: string | null
    slug: string
    title: string | null
    description: string | null
    authorId: string
    logoId: string
    metaTitle: string | null
    metaDescription: string | null
    seoKeywords: string | null
}

const apiBase = process.env.NEXT_PUBLIC_API_URL
const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE || 12
const BRANDS_LIST_PAGE_SIZE = 500

type IBrandListItem = {
    name?: string | null
    title?: string | null
    slug?: string
}

function getBrandDisplayName(
    brand: IBrandData | undefined,
    slug: string,
    listBrand?: IBrandListItem | null,
    productList?: ResultPLP
): string {
    const filterBrand = productList?.filters?.brands?.[0]

    return (
        brand?.name?.trim() ||
        brand?.title?.trim() ||
        listBrand?.name?.trim() ||
        listBrand?.title?.trim() ||
        filterBrand?.title?.trim() ||
        filterBrand?.name?.trim() ||
        slug
    )
}

async function fetchBrandFromListBySlug({
    locale,
    slug,
}: {
    locale: string
    slug: string
}): Promise<IBrandListItem | null> {
    let pageIndex = 0

    while (true) {
        const data: Response<IBrandListItem[]> | undefined = await fetch(
            `${apiBase}/v1/brands?offset=${pageIndex}&size=${BRANDS_LIST_PAGE_SIZE}`,
            {
                headers: { 'Accept-Language': locale },
                next: { revalidate: 24 * 60 * 60 },
            }
        ).then((r) => r.json())

        const match = data?.result?.find(
            (item) =>
                item.slug &&
                normalizeRouteSlug(item.slug) === normalizeRouteSlug(slug)
        )
        if (match) return match

        const pageLength = data?.result?.length ?? 0
        if (!pageLength || pageLength < BRANDS_LIST_PAGE_SIZE) break
        pageIndex += 1
    }

    return null
}

const getBrandFromListBySlug = cache(fetchBrandFromListBySlug)


async function resolveBrandDisplayName({
    brand,
    slug,
    locale,
    productList,
}: {
    brand: IBrandData
    slug: string
    locale: string
    productList?: ResultPLP
}): Promise<string> {
    const listBrand = await getBrandFromListBySlug({ locale, slug })
    return getBrandDisplayName(brand, slug, listBrand, productList)
}

async function fetchBrand({
    locale,
    slug,
}: {
    slug: string
    locale: string
}): Promise<Response<IBrandData> | undefined> {
    return fetch(`${apiBase}/v1/brands/slug/${encodeSlugForApi(slug)}`, {
        headers: { 'Accept-Language': locale },
        next: { revalidate: 24 * 60 * 60 },
    }).then((r) => r.json())
}

async function fetchInitialProducts({
    locale,
    slug,
    sortCityId,
    sort,
}: {
    slug: string
    locale: string
    sortCityId?: string
    sort?: string
}): Promise<Response<ResultPLP> | undefined> {
    if (!slug) return
    const effectiveSortCityId =
        sortCityId ?? getCustomerCityIdFromServerCookies()
    const sortCityParam = effectiveSortCityId
        ? `&sortCityId=${encodeURIComponent(effectiveSortCityId)}`
        : ''
    const sortParam = sort ? `&sort=${encodeURIComponent(sort)}` : ''

    return fetch(
        `${apiBase}/v1/brands/products/slug/${encodeSlugForApi(slug)}?size=${size}&offset=0${sortCityParam}${sortParam}`,
        {
            headers: { 'Accept-Language': locale },
            next: { revalidate: 24 * 60 * 60 },
        }
    ).then((r) => r.json())
}

export async function generateMetadata({
    params,
}: {
    params: { slug: string; locale: string }
}) {
    const slug = normalizeRouteSlug(params.slug)
    const { locale } = params
    const t = await getTranslations({ locale })

    const brandData = await fetchBrand({ locale, slug })
    const brand = brandData?.result
    if (!brand) return notFound()

    const displayName = await resolveBrandDisplayName({
        brand,
        slug,
        locale,
    })

    const title =
        brand.metaTitle?.trim() ||
        t('brandMetaTitle', { name: displayName })
    const description =
        brand.metaDescription?.trim() ||
        t('brandMetaDescription', { name: displayName })

    const canonical = getPathname({
        locale,
        href: { pathname: '/brand/[slug]', params: { slug } },
    })
    const defaultLocaleBrandPath = getPathname({
        locale: routing.defaultLocale,
        href: { pathname: '/brand/[slug]', params: { slug } },
    })

    const keywords = brand.seoKeywords
        ? brand.seoKeywords.split(',').map((k) => k.trim())
        : ['چهارسوق']

    return {
        title,
        description,
        alternates: {
            canonical,
            languages: altLang(defaultLocaleBrandPath),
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
                    url: '/logo.svg',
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
                    url: '/logo.svg',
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
    searchParams,
}: {
    params: { slug: string; locale: string }
    searchParams?: { sort?: string | string[] }
}) {
    const slug = normalizeRouteSlug(params.slug)
    const { locale } = params
    const sortParam = searchParams?.sort
    const sort =
        typeof sortParam === 'string'
            ? sortParam
            : Array.isArray(sortParam)
              ? sortParam[0]
              : undefined

    const brandData = await fetchBrand({ locale, slug })
    const brand = brandData?.result
    if (!brand) return notFound()

    const initialProducts = await fetchInitialProducts({
        locale,
        slug,
        sort,
    })

    const displayName = await resolveBrandDisplayName({
        brand,
        slug,
        locale,
        productList: initialProducts?.result,
    })
    const t = await getTranslations({ locale })
    const metaDescription =
        brand.metaDescription?.trim() ||
        t('brandMetaDescription', { name: displayName })

    const canonical = getPathname({
        locale,
        href: { pathname: '/brand/[slug]', params: { slug } },
    })

    const breadcrumbData: BreadcrumbItem[] = [
        {
            title: displayName,
        },
    ]

    const baseUrl = 'https://4sough.com'

    const breadcrumb = [
        {
            name: displayName,
            item: `${baseUrl}${canonical}`,
        },
    ]

    const products = initialProducts?.result?.products ?? []

    return (
        <>
            <CategoryJsonLd
                title={displayName}
                description={metaDescription}
                url={canonical}
                breadcrumb={breadcrumb}
                itemList={products.map((product, index) => ({
                    position: index + 1,
                    url:
                        baseUrl +
                        getPathname({
                            locale,
                            href: {
                                pathname: '/product/[slug]',
                                params: { slug: product.slug },
                            },
                        }),
                }))}
                numberOfItems={products.length}
            />
            <ContainerPrimary className="relative flex flex-col lg:gap-8">
                <BrandPage
                    title={displayName}
                    breadcrumbData={breadcrumbData}
                    initialData={initialProducts}
                    initialFetchSort={sort ?? ''}
                />
            </ContainerPrimary>
        </>
    )
}
