import {
    AttributesProps,
    InstancesProps,
    Product,
    SuggestedInstanceProps,
} from '@/components/product/type'
import { Separator } from '@/components/ui/separator'
import Attributes from './Attributes'
import Breadcrumb from './Breadcrumb'
import ButtonAddToCart from './ButtonAddToCart'
import DeliverySection from './DeliverySection'
import Highlights from './Highlights'
import ProductDescription from './ProductDescription'
import ProductFaq from './ProductFaq'
import ProductGallery from './ProductGallery'
import ProductTitleSection from './ProductTitleSection'
import ProductGridSkeleton from './ProductGridSkeleton'
import CustomerRatings from './CustomerRatings'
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

export default function DesktopProductPage({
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
            {/* Breadcrumb */}
            <div className="col-span-12 pt-6">
                <Breadcrumb
                    categories={p.category?.hierarchyCategories || []}
                    productName={p.name}
                />
            </div>

            {/* سمت چپ - Product Gallery + ProductData + Sellers */}
            <div className="col-span-7 flex flex-col gap-12">
                <ProductGallery
                    galleries={p.galleries || []}
                    productName={p.name}
                />

                {/* ProductData Section - زیر عکس */}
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

                {/* سایر فروشندگان حذف شد چون وجود ندارد */}
            </div>

            {/* سمت راست - ProductInfo */}
            <div className="col-span-5 pe-2">
                {/* Product Info */}
                <section className="flex flex-col gap-6">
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

                    <ButtonAddToCart />

                    <ShowProperties
                        fieldsValue={suggestedInstances?.[0]?.fieldsValue || []}
                    />

                    <WarrantySection />
                    <Separator />

                    <DeliverySection />
                    <Separator />

                    <ShopSection store={suggestedInstances?.[0]?.store} />
                </section>
            </div>

            {/* محصولات مرتبط با این کالا */}
            <div className="col-span-12">
                <ProductGridSkeleton
                    title="محصولات مرتبط با این کالا"
                    itemCount={5}
                />
            </div>

            {/* ترندهای فعلی */}
            <div className="col-span-12">
                <ProductGridSkeleton title="ترندهای فعلی" itemCount={5} />
            </div>

            {/* امتیاز و نظرات مشتریان */}
            <div className="col-span-12">
                <CustomerRatings />
            </div>
        </>
    )
}
