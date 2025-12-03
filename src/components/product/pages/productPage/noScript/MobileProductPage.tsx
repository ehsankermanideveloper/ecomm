import { GetProductBySlugResult } from '@/queries/product/useProductData'
import Attributes from './Attributes'
import Breadcrumb from './Breadcrumb'
import ButtonAddToCart from './ButtonAddToCart'
import DeliverySection from './DeliverySection'
import Highlights from './Highlights'
import MobileGallery from './MobileGallery'
import ProductDescription from './ProductDescription'
import ProductFaq from './ProductFaq'
import ProductGridSkeleton from './ProductGridSkeleton'
import CustomerRatings from './CustomerRatings'
import ProductTitleSection from './ProductTitleSection'
import ReturnPolicy from './ReturnPolicy'
import Services from './Services'
import ShowProperties from './ShowProperties'
import ShopSection from './ShopSection'
import Specifications from './Specifications'
import WarrantySection from './WarrantySection'

interface IProps {
    productSSR: GetProductBySlugResult
    faqList: any[]
}

export default function MobileProductPage({ productSSR, faqList }: IProps) {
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

    return (
        <>
            {/* Mobile Gallery */}
            <MobileGallery galleries={p.galleries || []} productName={p.name} />

            {/* Breadcrumb */}
            <div className="pt-10">
                <Breadcrumb
                    categories={p.category?.hierarchyCategories || []}
                    productName={p.name}
                />
            </div>

            {/* Product Information */}
            <div className="flex flex-col gap-4 rounded-lg bg-white p-4">
                <ProductTitleSection
                    brandTitle={p.brand?.title}
                    productName={p.name}
                    price={price}
                    currencySymbol={currencySymbol}
                />

                {/* Separator */}
                <hr className="border-gray-200" />

                {p && !p.isSimpleProduct && (
                    <Attributes attributes={attributes || []} />
                )}

                <ShowProperties
                    fieldsValue={suggestedInstances?.[0]?.fieldsValue || []}
                />

                <WarrantySection />

                <DeliverySection />

                <ShopSection store={suggestedInstances?.[0]?.store} />
            </div>

            {/* Product Data */}
            <div className="mt-8 flex flex-col gap-5">
                <Services />

                <hr className="border-gray-200" />

                {/* About Item Title */}
                <span className="text-xl font-bold text-grayscale-950">
                    درباره این محصول
                </span>

                <Highlights highlights={p.highlights || []} />

                <hr className="border-gray-200" />

                <ProductDescription description={p.description} />

                <hr className="border-gray-200" />

                <Specifications
                    fieldsValue={suggestedInstances?.[0]?.fieldsValue || []}
                />
                <hr className="border-gray-200" />

                <ReturnPolicy />

                <hr className="border-gray-200" />

                <ProductFaq />
            </div>

            {/* محصولات مرتبط با این کالا */}
            <ProductGridSkeleton
                title="محصولات مرتبط با این کالا"
                itemCount={5}
            />

            {/* ترندهای فعلی */}
            <ProductGridSkeleton title="ترندهای فعلی" itemCount={5} />

            {/* امتیاز و نظرات مشتریان */}
            <CustomerRatings />

            {/* Sticky Bottom Bar */}
            <div className="fixed bottom-0 end-0 start-0 z-10 flex flex-col items-start gap-2 bg-base-white p-4 shadow-sm">
                <div className="text-lg font-bold text-grayscale-950">
                    {suggestedInstances?.[0]?.formattedPrice?.fixed?.value?.toLocaleString()}{' '}
                    {currencySymbol}
                </div>
                <ButtonAddToCart />
            </div>
        </>
    )
}
