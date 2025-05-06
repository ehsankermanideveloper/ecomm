import ProductPage from '@/components/product/pages/desktop'
import ProductPageMobile from '@/components/product/pages/mobile'
import type { ProductResult } from '@/components/product/type'
import { Response } from '@/queries/types'
import { getTranslations } from 'next-intl/server'
import NotFoundPage from '../../not-found'
import { Locale, routing } from '@/i18n/routing'

const apiBase = process.env.NEXT_PUBLIC_API_URL

export async function generateStaticParams() {
    const res = await fetch(`${apiBase}/v1/market/cache`,{headers:{"accept-language":"fa-AF"}}).then((r) => r.json())
    const locales = routing?.locales

    return res?.result?.flatMap(
        (product: { slug: string; productId: string }) =>
            locales.map((locale) => ({
                slug: [product.productId, product.slug],
                locale,
            }))
    )
}

async function getProductData({
    slug,
    locale,
}: {
    slug: string[]
    locale: Locale
}): Promise<Response<ProductResult>> {
    const headers = new Headers()

    headers.set('Accept-Language', locale)
    

    const res = await fetch(
        `${apiBase}/v1/market/product/${slug?.[0]}/${slug?.[1]}`,
        {
            headers,
            next: { revalidate: 60 * 60, tags: ['product'] },
        }
    )
    
     setTimeout(() => {
        console.log()    
        
    }, 3000);
    return res.json()
}

export async function generateMetadata({
    params,
}: {
    params: { slug: string[]; locale: string }
}) {
    const t = await getTranslations()
    const product = await getProductData({
        slug: params.slug,
        locale: params?.locale as Locale,
    })

    if (!product?.result) {
        return {
            title: t('not-found-page-title'),
            description: t('not-found-page-content'),
        }
    }

    return {
        title: `${product.result.product.name} | 4sough`,
        description:
            product.result.product.description ||
            'Check out this product on My Store.',
        openGraph: {
            title: `${product.result.product.name} | 4sough`,
            description:
                product.result.product.description ||
                'Check out this product on My Store.',
            images: product.result.product.galleries?.[0]?.file?.link
                ? [
                      product.result.product.galleries.map(
                          (image) => image.file?.link
                      ),
                  ]
                : [],
        },
    }
}

export default async function ProductPageComponent({
    params,
}: {
    params: { slug: string[]; locale: string }
}) {
    const product = await getProductData({
        slug: params.slug,
        locale: params?.locale as Locale,
    })

    if (!product?.result) {
        return <NotFoundPage />
    }

    return (
        <>
            <div className="hidden lg:block">
                <ProductPage product={product.result} />
            </div>
            <div className="lg:hidden">
                <ProductPageMobile product={product.result} />
            </div>
        </>
    )
}
