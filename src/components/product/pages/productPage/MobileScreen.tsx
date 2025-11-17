import RelatedProduct from '../../relatedProduct'
import Breadcrumb from '@/components/breadcrumb'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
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
            <div className="grid grid-cols-12 gap-5">
                <div className="col-span-12 flex flex-col gap-6">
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
                </div>

                <div className="col-span-12">
                    <ProductInfo productSSR={productSSR} />
                </div>

                <div className="col-span-12">
                    <ProductData
                        highlights={highlights}
                        description={description}
                        fieldsValue={fieldsValue}
                        faqList={faqList}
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
