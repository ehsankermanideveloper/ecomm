import RelatedProduct from '../../relatedProduct'
import Breadcrumb from '@/components/breadcrumb'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import ProductReviews from '../productReviews'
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
        <section className="flex flex-col gap-16 px-16 pb-16 sm:gap-6 sm:px-4">
            <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 hidden pt-6 md:block">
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
                    className="col-span-7 flex flex-col gap-12 sm:col-span-12 sm:gap-5"
                >
                    <ProductGallery
                        galleries={productSSR?.product?.galleries ?? []}
                    />

                    <div className="block md:hidden">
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

                    {/* <ProductData
                        highlights={highlights}
                        description={description}
                        fieldsValue={fieldsValue}
                        faqList={faqList}
                    />

                    {sellers.length > 0 && <Sellers />} */}
                </div>

                {/* <div
                    id="left-container"
                    className="col-span-5 pe-2 sm:col-span-12"
                >
                    <ProductInfo productSSR={productSSR} />
                </div> */}
            </div>

            {/* <RelatedProduct
                categorySlug={product?.category?.slug}
                productId={product?.id}
            /> */}

            {/* <TrendingProducts
                categorySlug={product?.category?.slug}
                categoryId={product?.categoryId}
            /> */}

            {/* <ProductReviews
                productInstanceSlug={suggestedInstance?.slug ?? ''}
            /> */}

            {/* <LastViewedProducts categorySlug={product?.category?.slug} /> */}
        </section>
    )
}
