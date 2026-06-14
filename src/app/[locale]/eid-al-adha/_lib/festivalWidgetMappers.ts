import type {
    DiscountedProduct,
    FestivalFormattedPrice,
    FestivalWidgets,
} from '../_api/type'
import {
    BannerData,
    Device,
    type ProductCategoryWidget,
} from '@/queries/widgets/getWidgetsData'
import type { ProductPLP } from '@/queries/productList/getProductList'

type ImgRow = {
    file: { link: string; mimeType: string }
    device: 'desktop' | 'mobile'
    caption?: string
}

/** API may send `img` as a list of rows or as `{ desktop, mobile }` (e.g. FESTIVAL_HERO_BANNERS). */
function imgRowsFromWidgetData(
    img: ImgRow[] | { desktop: ImgRow; mobile: ImgRow }
): ImgRow[] {
    if (Array.isArray(img)) {
        return img
    }
    return [img.desktop, img.mobile].filter(Boolean) as ImgRow[]
}

const bannerShell: Omit<BannerData, 'id' | 'priority' | 'data'> = {
    createdAt: '',
    updatedAt: '',
    deletedAt: '',
    group: 'festival',
    type: 'festival',
    productId: null,
    categoryId: null,
    brandId: null,
}

function bannerFromRow(
    id: string,
    priority: number,
    imgs: ImgRow[],
    href: string | null
): BannerData {
    const desktop = imgs.find((i) => i.device === 'desktop')
    const mobile = imgs.find((i) => i.device === 'mobile') ?? desktop
    const dLink = desktop?.file.link ?? ''
    const dMime = desktop?.file.mimeType ?? 'image/jpeg'
    const mLink = mobile?.file.link ?? dLink
    const mMime = mobile?.file.mimeType ?? dMime
    const captionDesktop =
        desktop && 'caption' in desktop
            ? (desktop as { caption?: string }).caption
            : undefined
    const captionMobile =
        mobile && 'caption' in mobile
            ? (mobile as { caption?: string }).caption
            : undefined

    return {
        id,
        ...bannerShell,
        priority,
        data: {
            href: href ?? '',
            img: {
                desktop: {
                    id: `${id}-desktop`,
                    file: { link: dLink, mimeType: dMime },
                    device: Device.desktop,
                    ...(captionDesktop !== undefined
                        ? { caption: captionDesktop }
                        : {}),
                },
                mobile: {
                    id: `${id}-mobile`,
                    file: { link: mLink, mimeType: mMime },
                    device: Device.mobile,
                    ...(captionMobile !== undefined
                        ? { caption: captionMobile }
                        : {}),
                },
            },
        },
    }
}

function toNum(v: number | string | undefined): number | undefined {
    if (v === undefined) return undefined
    return typeof v === 'number' ? v : Number(v)
}

function resolvedFlatPrice(product: DiscountedProduct): {
    minPrice: number
    maxPrice: number
    currencyName: string
    currencySymbol: string
} {
    const fp = product.formattedPrice
    const curFromFp = fp?.min?.currency ?? fp?.fixed?.currency
    const minPrice =
        product.minPrice ??
        toNum(fp?.min?.value) ??
        toNum(fp?.fixed?.value) ??
        toNum(product.totalPrice)
    const maxPrice = product.maxPrice ?? toNum(fp?.max?.value) ?? minPrice
    const currencyName =
        product.currencyName ?? product.currency?.name ?? curFromFp?.name ?? ''
    const currencySymbol =
        product.currencySymbol ??
        product.currency?.symbol ??
        curFromFp?.symbol ??
        ''

    return {
        minPrice: minPrice ?? 0,
        maxPrice: maxPrice ?? minPrice ?? 0,
        currencyName,
        currencySymbol,
    }
}

function formattedPriceForPLP(
    product: DiscountedProduct
): NonNullable<ProductPLP['formattedPrice']> {
    const fp = product.formattedPrice
    if (fp) {
        return festivalFormattedToPLP(fp)
    }
    const r = resolvedFlatPrice(product)
    const currency = { name: r.currencyName, symbol: r.currencySymbol }
    return {
        fixed: { value: r.minPrice, currency },
        min: { value: r.minPrice, currency },
        max: { value: r.maxPrice, currency },
    }
}

function festivalFormattedToPLP(
    fp: FestivalFormattedPrice
): NonNullable<ProductPLP['formattedPrice']> {
    const base = {
        min: fp.min,
        max: fp.max,
        fixed: fp.fixed,
        ...(fp.afterDiscount !== undefined
            ? { afterDiscount: fp.afterDiscount }
            : {}),
    }
    if (!fp.discount) {
        return base
    }
    return {
        ...base,
        discount: {
            amount: String(fp.discount.amount),
            id: fp.discount.id,
            precent: fp.discount.precent,
            maxUsagePerUser: fp.discount.maxUsagePerUser,
        },
    }
}

export function dealToPLP(product: DiscountedProduct): ProductPLP {
    return {
        activeStoreCount: product?.activeStoreCount,
        title: product.title,
        productName: product.productName,
        productCode: product.productCode,
        cities: product.cities,
        productModel: product.productModel,
        productId: product.productId,
        slug: product.slug,
        instanceCount: product.instanceCount,
        salesCount: product.salesCount,
        colorOptions: product.colorOptions,
        productInstanceIds: product.productInstanceIds,
        gallery: product.gallery?.map((g) => ({
            url: g.url,
            fileId: g.fileId,
            priority: g.priority,
            altText: g.altText,
        })),
        viewsCount: product.viewsCount,
        review: product.review,
        totalPrice: product.totalPrice,
        createdAt: product.createdAt,
        categoryId: product.categoryId,
        rn: product.rn,
        wishList: { favorite: false },

        formattedPrice: formattedPriceForPLP(product),
    }
}

export function catsWidget(
    widget: Extract<FestivalWidgets, { typeName: 'DISCOUNTED_CATEGORIES' }>
): ProductCategoryWidget {
    const rows = [...widget.data].sort((a, b) => a.priority - b.priority)
    const data: ProductPLP[] = rows.map((c) => ({
        activeStoreCount: c?.activeStoreCount??0,
        slug: c.slug,
        name: c.name,
        image: c.image
            ? {
                  id: c.image.id,
                  link: c.image.link,
                  altText: c.image.altText,
              }
            : c.icon
              ? {
                    id: c.icon.id,
                    link: c.icon.link,
                    altText: c.icon.altText,
                }
              : undefined,
        wishList: { favorite: false },
        maxDiscount: c.maxDiscount
            ? {
                  precent: c.maxDiscount.percent,
                  amount: String(c.maxDiscount.amount),
              }
            : undefined,
    }))

    return {
        typeName: 'product_categories',
        title: widget.title,
        data,
        viewAll: {
            exist: widget.viewAll.exist,
            url: widget.viewAll.url ?? '',
        },
    }
}

export function widgetBanners(
    widget: Extract<
        FestivalWidgets,
        | { typeName: 'FESTIVAL_HERO_BANNERS' }
        | { typeName: 'SERVICE_BANNERS' }
        | { typeName: 'FESTIVAL_MIDDLE_BANNERS' }
    >
): BannerData[] {
    const rows = [...widget.data].sort((a, b) => a.priority - b.priority)
    return rows.map((row) =>
        bannerFromRow(
            row.id,
            row.priority,
            imgRowsFromWidgetData(
                row.data.img as ImgRow[] | { desktop: ImgRow; mobile: ImgRow }
            ),
            row.data.href
        )
    )
}
