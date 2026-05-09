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

interface ViewAll {
    exist: boolean
    url: string | null
}

// ==================== Product (for DISCOUNTED_PRODUCTS) ====================

export interface DiscountedProduct {
    title: string
    productId: string
    slug: string
    currencySymbol: string
    currencyName: string
    instanceCount: string // numeric string
    minPrice: number
    maxPrice: number
    totalPrice: string // numeric string
    salesCount: string // numeric string
    colorOptions: string[] // hex color codes or empty
    gallery: GalleryImage[]
    viewsCount: string // numeric string
    createdAt: string // ISO datetime
    productName: string
    productModel: string
    productCode: string
    categoryId: string
    productInstanceIds: string[]
    rn: string // numeric string
    cities: City[]
    review: Review
}

// ==================== Category (for DISCOUNTED_CATEGORIES) ====================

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
    id: string
    name: string
    slug: string
    description: string // HTML content
    type: string // e.g., 'GROUP'
    priority: number
    parentId: string | null
    image: CategoryImage | null
    icon: CategoryImage | null
    maxDiscount: MaxDiscount | null
}

// ==================== Banner Types (for SERVICE_BANNERS, HERO, MIDDLE) ====================

interface BannerFile {
    link: string
    mimeType: string
}

interface BaseBannerImage {
    file: BannerFile
    lang: string // e.g., 'en', 'fa-AF', 'ps'
    device: 'desktop' | 'mobile'
}

interface ServiceBannerImage extends BaseBannerImage {
    caption: string // service banners have caption
}

interface HeroBannerImage extends BaseBannerImage {
    // No caption field in hero banners
}

interface MiddleBannerImage extends BaseBannerImage {
    // No caption field in middle banners (based on example)
}

interface ServiceBanner {
    id: string
    priority: number
    data: {
        img: ServiceBannerImage[]
        href: null // always null in given data
    }
}

interface HeroBanner {
    id: string
    priority: number
    data: {
        /** Either a list of device rows or a single `{ desktop, mobile }` pair from the festival API. */
        img:
            | HeroBannerImage[]
            | {
                  desktop: HeroBannerImage
                  mobile: HeroBannerImage
              }
        href: string | null
    }
}

interface MiddleBanner {
    id: string
    priority: number
    data: {
        img:
            | MiddleBannerImage[]
            | {
                  desktop: MiddleBannerImage
                  mobile: MiddleBannerImage
              }
        href: string | null // example has a URL for middle banner
    }
}

// ==================== Widget Union ====================

export type FestivalWidgets =
    | {
          typeName: 'DISCOUNTED_PRODUCTS'
          title: string
          subTitle?: string
          viewAll: ViewAll
          data: DiscountedProduct[]
      }
    | {
          typeName: 'DISCOUNTED_CATEGORY_PRODUCTS'
          title: string
          subTitle?: string
          viewAll: ViewAll
          data: DiscountedProduct[]
      }
    | {
          typeName: 'DISCOUNTED_CATEGORIES'
          title: string
          subTitle?: string
          viewAll: ViewAll
          data: DiscountedCategory[]
      }
    | {
          typeName: 'SERVICE_BANNERS'
          title: string
          subTitle?: string
          viewAll: ViewAll
          data: ServiceBanner[]
      }
    | {
          typeName: 'FESTIVAL_HERO_BANNERS'
          title: string
          subTitle?: string
          viewAll: ViewAll
          data: HeroBanner[]
      }
    | {
          typeName: 'FESTIVAL_MIDDLE_BANNERS'
          title: string
          subTitle?: string
          viewAll: ViewAll
          data: MiddleBanner[]
      }

// ==================== Root Object ====================

// export interface FestivalWidgets {
//     success: boolean
//     result: Widget[]
// }
