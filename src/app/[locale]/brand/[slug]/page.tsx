// app/[locale]/search/[slug]/page.tsx

import { getCustomerCityIdFromServerCookies } from '@/feature/customerCity/cookie.server'
import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'
import BrandPage from '../_components/brandPage/index'
import ContainerPrimary from '@/components/containers/primary'

export const revalidate = 24 * 60 * 60 // ISR فعال برای کل صفحه

interface IBrandData {
    name: string
    slug: string
    title: string
    description: string
    authorId: string
    logoId: string
    metaTitle: string
    metaDescription: string
    seoKeywords: string
}

const apiBase = process.env.NEXT_PUBLIC_API_URL
const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE || 12

export async function fetchBrand({
    locale,
    slug,
}: {
    slug: string
    locale: string
}): Promise<Response<IBrandData> | undefined> {
    return fetch(`${apiBase}/v1/brands/slug/${slug}`, {
        headers: { 'Accept-Language': locale },
        next: { revalidate: 24 * 60 * 60 },
    }).then((r) => r.json())
}

export async function fetchInitialProducts({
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
    const sortParam = sort
        ? `&sort=${encodeURIComponent(sort)}`
        : ''

    return fetch(
        `${apiBase}/v1/brands/products/slug/${slug}?size=${size}&offset=0${sortCityParam}${sortParam}`,
        {
            headers: { 'Accept-Language': locale },
            next: { revalidate: 24 * 60 * 60 },
        }
    ).then((r) => r.json())
}

/* --------------------------------------------------
   ساخت استاتیک مسیرها با تمام کتگوری‌ها
-------------------------------------------------- */

// export async function generateStaticParams() {
//     const apiBase = process.env.NEXT_PUBLIC_API_URL

//     try {
//         const res = await fetch(`${apiBase}/v1/categories?offset=0&size=500`, {
//             cache: 'no-store',
//         })

//         if (!res.ok) {
//             console.error('❌ categories API failed in build')
//             return [] // مهم
//         }

//         const data = await res.json()

//         if (!data?.result) {
//             console.error('❌ categories result is empty')
//             return []
//         }

//         return data.result.flatMap((cat: any) => [
//             { slug: cat.slug, locale: 'fa' },
//             { slug: cat.slug, locale: 'en' },
//         ])
//     } catch (err) {
//         console.error('❌ generateStaticParams error:', err)
//         return [] // مهم
//     }
// }

/* --------------------------------------------------
   متادیتا
-------------------------------------------------- */

// export async function generateMetadata({
//     params,
// }: {
//     params: { slug: string; locale: string }
// }) {
//     const { slug, locale } = params

//     const t = await getTranslations({ locale })

//     const brandData = await fetchBrand(params)
//     const brand = brandData?.result
//     if (!brand) return notFound()

//     const title = brand?.metaTitle || `خرید ${brand?.name} - چهارسوق`
//     const description =
//         brand?.metaDescription ||
//         `خرید آنلاین ${brand?.name} در افغانستان با بهترین قیمت از چهارسوق.`

//     // const canonical = category.seoCanonicalTag
//     //     ? category.seoCanonicalTag
//     //     : locale === routing.defaultLocale
//     //       ? `/brand/${slug}`
//     //       : `/${locale}/brand/${slug}`

//     const keywords = brand?.seoKeywords
//         ? brand?.seoKeywords.split(',').map((k) => k.trim())
//         : ['چهارسوق']

//     return {
//         title,
//         description,
//         alternates: {
//             // canonical,
//             languages: altLang(`/brand/${slug}`),
//         },
//         // robots: {
//         //     follow: isProduction ? category.seoFollow : false,
//         //     index: isProduction ? category.seoIndex : false,
//         // },
//         openGraph: {
//             type: 'website',
//             // url: canonical,
//             title,
//             description,
//             locale,
//             siteName: t('websiteName'),
//             images: [
//                 {
//                     url: '/logo.svg',
//                     width: 1042,
//                     height: 1042,
//                     alt: title,
//                 },
//             ],
//         },
//         twitter: {
//             card: 'summary_large_image',
//             title,
//             description,
//             images: [
//                 {
//                     url: '/logo.svg',
//                     width: 1042,
//                     height: 1042,
//                     alt: title,
//                 },
//             ],
//         },
//         keywords,
//     }
// }

/* --------------------------------------------------
   صفحه اصلی PLP
-------------------------------------------------- */

export default async function Page({
    params,
    searchParams,
}: {
    params: { slug: string; locale: string }
    searchParams?: { sort?: string | string[] }
}) {
    const { slug, locale } = params
    const sortParam = searchParams?.sort
    const sort =
        typeof sortParam === 'string'
            ? sortParam
            : Array.isArray(sortParam)
              ? sortParam[0]
              : undefined

    const brandData = await fetchBrand(params)
    const initialProducts = await fetchInitialProducts({ ...params, sort })

    // if (!brandData?.result || !initialProducts?.result) {
    //     return notFound()
    // }

    // const canonical = getPathname({
    //     locale,
    //     href: { pathname: `/brand/[slug]`, params: { slug } },
    // })

    // const breadcrumbData = {
    //     title: brandData?.result?.name,
    //     url: getPathname({
    //         locale,
    //         href: {
    //             pathname: `/brand/[slug]`,
    //             params: { slug: brandData?.result?.slug },
    //         },
    //     }),
    // }

    // const baseUrl = 'https://4sough.com'

    // const breadcrumb = {
    //     name: brandData?.result?.title,
    //     item: `${baseUrl}/brand/${brandData?.result?.slug}`,
    // }

    return (
        <>
            {/* <CategoryJsonLd
                title={brandData.result.name}
                description={brandData.result.metaDescription || ''}
                url={canonical}
                breadcrumb={[]}
                itemList={initialProducts?.result?.map(
                    (product, index) => ({
                        position: index + 1,
                        url:
                            baseUrl +
                            getPathname({
                                locale,
                                href: {
                                    pathname: `/product/[slug]`,
                                    params: { slug: product?.slug },
                                },
                            }),
                    })
                )}
                numberOfItems={initialProducts.result.products.length || 0}
            /> */}
            <ContainerPrimary className="relative flex flex-col lg:gap-8">
                <BrandPage
                    title={brandData?.result?.title ?? ''}
                    initialData={initialProducts}
                    initialFetchSort={sort ?? ''}
                />
            </ContainerPrimary>
        </>
    )
}
