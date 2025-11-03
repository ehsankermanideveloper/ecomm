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
import Sellers from '../../sellers'
import ProductData from './components/ProductData'
import { FieldsValueProduct, Product } from '@/components/product/type'
interface ProductPageDesktopProps {
    productSSR?: GetProductBySlugResult
}
export default function ProductPageDesktop({
    productSSR,
}: ProductPageDesktopProps) {
    console.log(productSSR)
    const { product, suggestedInstance } = useProductData()

    // const highlights: Product['highlights'] =
    //     product?.highlights || productSSR?.product?.highlights || []
    const highlights: Product['highlights'] = [
        'ماژیک وایت‌برد با زنده‌ترین جوهر تا کنون از برند EXPO',
        'جوهر پررنگ باعث می‌شود اطلاعات از فاصله دور راحت‌تر خوانده شود.',
        'ساخته شده برای وایت‌برد و فراتر از آن، نوشته‌ها روی بیشتر سطوح غیرمتخلخل مانند شیشه، آکریلیک و غیره به خوبی دیده می‌شوند!',
        'به‌راحتی و تمیز با پاک‌کن EXPO یا یک پارچه خشک پاک می‌شود.',
        'ماژیک‌های نوک‌ریز مناسب برای خطوط دقیق و جزئیات کامل هستند.',
        'ماژیک‌های نوک‌ریز مناسب برای خطوط دقیق و جزئیات کامل هستند.',
    ]
    const description: Product['description'] = product?.description ||
        productSSR?.product?.description || { html: '' }
    const fieldsValue: FieldsValueProduct[] =
        suggestedInstance?.fieldsValue ??
        productSSR?.suggestedProductInstances?.[0]?.fieldsValue

    return (
        <section className="grid grid-cols-12 px-16">
            <div className="col-span-12 py-6">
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
                <div className="h-[600px] w-full bg-[#F2F2F2]" />

                <ProductData
                    highlights={highlights}
                    description={description}
                    fieldsValue={fieldsValue}
                />
            </div>

            <div id="left-container" className="col-span-5"></div>
        </section>
    )
}
