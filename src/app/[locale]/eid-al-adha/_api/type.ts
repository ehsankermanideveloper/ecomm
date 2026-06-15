// ==================== Basic Reusable Types ====================

interface GalleryImage {
    url: string
    fileId: string
    altText: string | null
    priority: number
}

interface City {
    id: string
    name: string
}

interface Review {
    avg: number
    count: number
}

export interface ViewAll {
    exist: boolean
    url: string | null
}

/** قیمت‌های بازگشتی از ویجت‌های محصول فستیوال (`data.json` / API واقعی). */
export interface FestivalMoneyBucket {
    value: number
    currency: {
        symbol: string
        name: string
    }
}

export interface FestivalProductDiscount {
    amount: number
    id: string
    precent: number
    maxUsagePerUser: number
}

export interface FestivalFormattedPrice {
    min: FestivalMoneyBucket
    max: FestivalMoneyBucket
    fixed: FestivalMoneyBucket
    afterDiscount?: FestivalMoneyBucket
    discount?: FestivalProductDiscount
}

// ==================== Product (DISCOUNTED_* widgets) ====================

export interface DiscountedProduct {
    title: string
    productId: string
    activeStoreCount: number
    slug: string
    instanceCount: string
    totalPrice: string
    salesCount: string
    colorOptions: string[]
    gallery: GalleryImage[]
    viewsCount: string
    createdAt: string
    productName: string
    productModel: string
    productCode: string
    categoryId: string
    productInstanceIds: string[]
    rn: string
    cities: City[]
    review: Review
    /** شکل اصلی قیمت در پاسخ فستیوال */
    formattedPrice?: FestivalFormattedPrice
    currency?: {
        symbol: string
        name: string
    }
    /** در صورت ارسال فیلدهای تخت از API */
    currencySymbol?: string
    currencyName?: string
    minPrice?: number
    maxPrice?: number
}

// ==================== Category (DISCOUNTED_CATEGORIES) ====================

interface CategoryImage {
    id: string
    link: string
    altText: string | null
}

interface MaxDiscount {
    percent: number
    amount: number
}

interface DiscountedCategory {
    activeStoreCount: number
    id: string
    name: string
    slug: string
    description?: string
    type: string
    priority: number
    parentId: string | null
    image: CategoryImage | null
    icon: CategoryImage | null
    maxDiscount: MaxDiscount | null
}

// ==================== Banners ====================

interface BannerFile {
    link: string
    mimeType: string
}

interface HeroMiddleBannerSide {
    file: BannerFile
    lang: string
    device: 'desktop' | 'mobile'
    id?: string
}

interface ServiceBannerSide extends HeroMiddleBannerSide {
    caption: string
}

export type NestedDesktopMobile<T> = { desktop: T; mobile: T }

interface ServiceBanner {
    id: string
    priority: number
    data: {
        img: NestedDesktopMobile<ServiceBannerSide>
        href: string | null
    }
}

interface HeroBanner {
    id: string
    priority: number
    data: {
        img: HeroMiddleBannerSide[] | NestedDesktopMobile<HeroMiddleBannerSide>
        href: string | null
    }
}

interface MiddleBanner {
    id: string
    priority: number
    data: {
        img: HeroMiddleBannerSide[] | NestedDesktopMobile<HeroMiddleBannerSide>
        href: string | null
    }
}

// ==================== Widget union ====================

type FestivalWidgetCommon<Type extends string, Payload> = {
    typeName: Type
    title: string
    subTitle?: string
    priority: number
    viewAll: ViewAll
    data: Payload
}

export type FestivalWidgets =
    | FestivalWidgetCommon<'DISCOUNTED_PRODUCTS', DiscountedProduct[]>
    | FestivalWidgetCommon<'DISCOUNTED_CATEGORY_PRODUCTS', DiscountedProduct[]>
    | FestivalWidgetCommon<'DISCOUNTED_CATEGORIES', DiscountedCategory[]>
    | FestivalWidgetCommon<'SERVICE_BANNERS', ServiceBanner[]>
    | FestivalWidgetCommon<'FESTIVAL_HERO_BANNERS', HeroBanner[]>
    | FestivalWidgetCommon<'FESTIVAL_MIDDLE_BANNERS', MiddleBanner[]>

export type FestivalWidgetTypeName = FestivalWidgets['typeName']

/** آرایهٔ `result` از پاسخ `/v1/market/widgets/festival`. */
export type FestivalWidgetsList = readonly FestivalWidgets[]
