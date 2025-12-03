import { GetProductBySlugResult } from '@/queries/product/useProductData'
import DesktopProductPage from './components/noScript/DesktopProductPage'
import MobileProductPage from './components/noScript/MobileProductPage'
import ContainerPrimary from '@/components/containers/primary'
// import ProductStickyHeader from './components/noScript/ProductStickyHeader'

interface IProps {
    productSSR: GetProductBySlugResult
}

export default function ServerProductPage({ productSSR }: IProps) {
    const p = productSSR.product
    const instances = productSSR.instances
    const attributes = productSSR.attributes
    const suggestedInstances = productSSR.suggestedProductInstances

    if (!p) {
        return <div>محصول یافت نشد</div>
    }

    const price = suggestedInstances?.[0]?.price
    const currencySymbol =
        suggestedInstances?.[0]?.formattedPrice?.fixed?.currency?.symbol ||
        'AFN'

    // Sample FAQ list for demo
    const faqList = [
        {
            id: 0,
            question: 'آیا روی خود ماژیک نوشته شده که قابل شستشو است؟',
            answer: 'سلام – سؤال بسیار خوبی است. این محصول از پوست، اکثر لباس‌های قابل شستشو و بیشتر دیوارهای رنگ‌شده پاک می‌شود.',
            questionDate: '18 دی 1402',
            answerDate: '20 دی 1402',
        },
        {
            id: 1,
            question: 'آیا این محصول گارانتی دارد؟',
            answer: 'بله، این محصول دارای گارانتی اصل بودن کالا است.',
            questionDate: '15 دی 1402',
            answerDate: '17 دی 1402',
        },
        {
            id: 2,
            question: 'چگونه باید از این محصول استفاده کنم؟',
            answer: 'برای استفاده بهینه، محصول را طبق دستورالعمل روی سطح تمیز قرار دهید و اجازه دهید خشک شود.',
            questionDate: '12 دی 1402',
            answerDate: '14 دی 1402',
        },
        {
            id: 3,
            question: 'آیا این محصول برای کودکان مناسب است؟',
            answer: 'این محصول برای استفاده بزرگسالان طراحی شده و باید دور از دسترس کودکان نگهداری شود.',
            questionDate: '10 دی 1402',
            answerDate: '12 دی 1402',
        },
        {
            id: 4,
            question: 'ابعاد بسته‌بندی چقدر است؟',
            answer: 'ابعاد بسته‌بندی استاندارد ۲۰x۱۵x۵ سانتی‌متر است.',
            questionDate: '8 دی 1402',
            answerDate: '10 دی 1402',
        },
    ]

    return (
        <>
            {/* Product Sticky Header */}
            {/* <div className="col-span-12">
                <ProductStickyHeader
                    product={p}
                    selectedInstance={suggestedInstances?.[0]}
                />
            </div> */}
            <ContainerPrimary>
                <div id="ssr-product-fallback">
                    <section className="hidden flex-col gap-16 pb-16 lg:flex">
                        {/* Desktop Layout */}
                        <div className="grid grid-cols-12 gap-6">
                            <DesktopProductPage
                                p={p}
                                attributes={attributes}
                                suggestedInstances={suggestedInstances}
                                price={price}
                                currencySymbol={currencySymbol}
                                faqList={faqList}
                            />
                        </div>
                    </section>

                    {/* Mobile Layout */}
                    <section className="flex flex-col gap-5 px-4 pb-16 lg:hidden">
                        <MobileProductPage
                            p={p}
                            attributes={attributes}
                            suggestedInstances={suggestedInstances}
                            price={price}
                            currencySymbol={currencySymbol}
                            faqList={faqList}
                        />
                    </section>
                </div>
            </ContainerPrimary>
        </>
    )
}
