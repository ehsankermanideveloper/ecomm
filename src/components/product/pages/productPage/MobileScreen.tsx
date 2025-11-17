import RelatedProduct from '../../relatedProduct'
import Breadcrumb from '@/components/breadcrumb'
import useProductData, {
    GetProductBySlugResult,
} from '@/queries/product/useProductData'
import ProductReviews from '../productReviews'
import ProductData from './components/productData'
import {
    FieldsValueProduct,
    Product,
    SuggestedInstanceProps,
} from '@/components/product/type'
import { TFaqItem } from '@/types/product'
import Sellers from './components/sellers'
import ProductInfo from './components/productInfo'
import ProductGallery from './components/productGallery'
import TrendingProducts from '../../trendingProducts'
import LastViewedProducts from '../../lastViewedProducts'

interface IProps {
    productSSR?: GetProductBySlugResult
    product: Product | undefined
    suggestedInstance: SuggestedInstanceProps
    sellers: SuggestedInstanceProps[]
    highlights: Product['highlights']
    description: Product['description']
    fieldsValue: FieldsValueProduct[]
    faqList: TFaqItem[]
}

export default function MobileScreen({
    productSSR,
    product,
    suggestedInstance,
    sellers,
    highlights,
    description,
    fieldsValue,
    faqList,
}: IProps) {
    return (
        <section className="flex flex-col gap-6 px-4 pb-16 md:hidden">
            <div className="grid grid-cols-12 gap-6">
                <div
                    id="right-container"
                    className="col-span-7 flex flex-col gap-12 sm:col-span-12 sm:gap-5"
                >
                    <ProductGallery
                        galleries={productSSR?.product?.galleries ?? []}
                    />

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
