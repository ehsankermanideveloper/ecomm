import ContainerPrimary from '@/components/containers/primary'
import InformationProduct from '@/components/product/info'
import SliderProduct from '@/components/sliders/product'
import { Suspense } from 'react'
import RelatedProduct from '../../relatedProduct'

import Breadcrumb from '@/components/breadcrumb'
import Divider from '@/components/divider'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import ProductReviews from '../productReviews'
import AddToBasketCard from './components/AddToBasketCard'
import MarketingOptions from './components/MarketingOptions'
import AboutProduct from '../../aboutProduct'
import ProductData from './components/productData'
import { FieldsValueProduct, Product } from '@/components/product/type'
import { TFaqItem } from '@/types/product'
import Sellers from './components/sellers'
import ProductInfo from './components/productInfo'
import ProductGallery from './components/productGallery'
import TrendingProducts from '../../trendingProducts'
import LastViewedProducts from '../../lastViewedProducts'
interface ProductPageDesktopProps {
    productSSR?: GetProductBySlugResult
}

const images = [
    '/landing/register.png',
    '/landing/qased-map.jpg',
    '/landing/register.png',
    '/landing/qased-map.jpg',
    '/landing/register.png',
    '/landing/qased-map.jpg',
    '/landing/register.png',
]

export default function ProductPageDesktop({
    productSSR,
}: ProductPageDesktopProps) {
    const { product, suggestedInstance, sellers } = useProductData()

    const highlights: Product['highlights'] =
        product?.highlights || productSSR?.product?.highlights || []
    const description: Product['description'] = product?.description ||
        productSSR?.product?.description || { html: '' }
    const fieldsValue: FieldsValueProduct[] =
        suggestedInstance?.fieldsValue ??
        productSSR?.suggestedProductInstances?.[0]?.fieldsValue
    const faqList: TFaqItem[] = [
        {
            id: 0,
            question:
                'آیا روی خود ماژیک نوشته شده که قابل شستشو است؟ یا راهی برای تشخیص آن از ماژیک‌های غیرقابل شستشو وجود دارد؟ (تصاویر موجود دقیقاً مشابه به نظر می‌رسند)',
            answer: 'سلام – سؤال بسیار خوبی است. این محصول از پوست، اکثر لباس‌های قابل شستشو و بیشتر دیوارهای رنگ‌شده پاک می‌شود. با این حال، باید از کاغذ دیواری، چوب ناتمام، وینیل، فرش و سایر سطوحی که قابل شستشو نیستند دور نگه داشته شود. ممنون – موریس.',
            questionDate: '18 دی 1402',
            answerDate: '20 دی 1402',
        },
        {
            id: 1,
            question:
                'آیا روی خود ماژیک نوشته شده که قابل شستشو است؟ یا راهی برای تشخیص آن از ماژیک‌های غیرقابل شستشو وجود دارد؟ (تصاویر موجود دقیقاً مشابه به نظر می‌رسند)',
            answer: 'سلام – سؤال بسیار خوبی است. این محصول از پوست، اکثر لباس‌های قابل شستشو و بیشتر دیوارهای رنگ‌شده پاک می‌شود. با این حال، باید از کاغذ دیواری، چوب ناتمام، وینیل، فرش و سایر سطوحی که قابل شستشو نیستند دور نگه داشته شود. ممنون – موریس.',
            questionDate: '12 دی 1402',
            answerDate: '15 دی 1402',
        },
        {
            id: 2,
            question:
                'آیا روی خود ماژیک نوشته شده که قابل شستشو است؟ یا راهی برای تشخیص آن از ماژیک‌های غیرقابل شستشو وجود دارد؟ (تصاویر موجود دقیقاً مشابه به نظر می‌رسند)',
            answer: 'سلام – سؤال بسیار خوبی است. این محصول از پوست، اکثر لباس‌های قابل شستشو و بیشتر دیوارهای رنگ‌شده پاک می‌شود. با این حال، باید از کاغذ دیواری، چوب ناتمام، وینیل، فرش و سایر سطوحی که قابل شستشو نیستند دور نگه داشته شود. ممنون – موریس.',
            questionDate: '12 دی 1402',
            answerDate: '15 دی 1402',
        },
        {
            id: 3,
            question:
                'آیا روی خود ماژیک نوشته شده که قابل شستشو است؟ یا راهی برای تشخیص آن از ماژیک‌های غیرقابل شستشو وجود دارد؟ (تصاویر موجود دقیقاً مشابه به نظر می‌رسند)',
            answer: 'سلام – سؤال بسیار خوبی است. این محصول از پوست، اکثر لباس‌های قابل شستشو و بیشتر دیوارهای رنگ‌شده پاک می‌شود. با این حال، باید از کاغذ دیواری، چوب ناتمام، وینیل، فرش و سایر سطوحی که قابل شستشو نیستند دور نگه داشته شود. ممنون – موریس.',
            questionDate: '12 دی 1402',
            answerDate: '15 دی 1402',
        },
    ]

    return (
        <section className="flex flex-col gap-16 px-16 pb-16">
            <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 pt-6">
                    <Breadcrumb
                        data={
                            product?.category?.hiararchyCategories?.map(
                                (category) => ({
                                    title: category.name,
                                    url: `/search/${category.slug}`,
                                })
                            ) ?? []
                        }
                    />
                </div>

                <div
                    id="right-container"
                    className="col-span-7 flex flex-col gap-12"
                >
                    <ProductGallery
                        galleries={productSSR?.product?.galleries ?? []}
                    />

                    <ProductData
                        highlights={highlights}
                        description={description}
                        fieldsValue={fieldsValue}
                        faqList={faqList}
                    />

                    {sellers.length > 0 && <Sellers />}
                </div>

                <div id="left-container" className="col-span-5 pe-2">
                    <ProductInfo productSSR={productSSR} />
                </div>
            </div>

            <RelatedProduct
                categorySlug={product?.category?.slug}
                productId={product?.id}
            />

            <TrendingProducts
                categorySlug={product?.category?.slug}
                categoryId={product?.categoryId}
            />

            <ProductReviews
                productInstanceSlug={suggestedInstance?.slug ?? ''}
            />

            <LastViewedProducts categorySlug={product?.category?.slug} />
        </section>
    )
}
