import type { DiscountedProduct, FestivalWidgets } from '../_api/type'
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

export function dealToPLP(product: DiscountedProduct): ProductPLP {
    return {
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

        formattedPrice: {
            fixed: {
                value: product.minPrice,
                currency: {
                    name: product.currencyName,
                    symbol: product.currencySymbol,
                },
            },
            min: {
                value: product.minPrice,
                currency: {
                    name: product.currencyName,
                    symbol: product.currencySymbol,
                },
            },
            max: {
                value: product.maxPrice,
                currency: {
                    name: product.currencyName,
                    symbol: product.currencySymbol,
                },
            },
        },
    }
}

export function catsWidget(
    widget: Extract<FestivalWidgets, { typeName: 'DISCOUNTED_CATEGORIES' }>
): ProductCategoryWidget {
    const rows = [...widget.data].sort((a, b) => a.priority - b.priority)
    const data: ProductPLP[] = rows.map((c) => ({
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
