import {
    AttributesProps,
    Product,
    SuggestedInstanceProps,
} from '@/components/product/type'
import Attributes from './Attributes'
import Breadcrumb from './Breadcrumb'
import ButtonAddToCart from './ButtonAddToCart'
import CustomerRatings from './CustomerRatings'
import DeliverySection from './DeliverySection'
import Highlights from './Highlights'
import ProductDescription from './ProductDescription'
import ProductFaq from './ProductFaq'
import ProductGallery from './ProductGallery'
import ProductGridSkeleton from './ProductGridSkeleton'
import ProductTitleSection from './ProductTitleSection'
import ReturnPolicy from './ReturnPolicy'
import Services from './Services'
import ShopSection from './ShopSection'
import ShowProperties from './ShowProperties'
import Specifications from './Specifications'
import WarrantySection from './WarrantySection'

interface IProps {
    p: Product
    attributes: AttributesProps[]
    suggestedInstances: SuggestedInstanceProps[]
    price: number
    currencySymbol: string
    faqList: any[]
}

export default function MobileProductPage({
    p,
    attributes,
    suggestedInstances,
    price,
    currencySymbol,
    faqList,
}: IProps) {
    if (!p) {
        return <div>محصول یافت نشد</div>
    }

    return (
        <>
            {/* Mobile Gallery */}
            <ProductGallery
                galleries={p.galleries || []}
                productName={p.name}
            />

            {/* Breadcrumb */}
            <div className="pt-10">
                <Breadcrumb
                    categories={p.category?.hierarchyCategories || []}
                    productName={p.name}
                />
            </div>

            {/* Product Information */}
            <div className="flex flex-col gap-4">
                <ProductTitleSection
                    brandTitle={p.brand?.title}
                    productName={p.name}
                    price={price}
                    currencySymbol={currencySymbol}
                    rating={0}
                    totalReviews={0}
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
            <div className="flex flex-col gap-5">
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
