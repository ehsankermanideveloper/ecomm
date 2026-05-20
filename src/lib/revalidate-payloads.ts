import { defaultLocale, locales } from '@/config'

export type RevalidatePayload = {
    tags?: string[]
    paths?: string[]
}

export function allProductsRevalidatePayload(): RevalidatePayload {
    return { tags: ['products'] }
}

export function productRevalidatePayload(slug: string): RevalidatePayload {
    const paths = locales.map((locale) =>
        locale === defaultLocale
            ? `/product/${slug}`
            : `/${locale}/product/${slug}`
    )

    return {
        tags: ['products', `product:${slug}`],
        paths,
    }
}
