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
import ProductInfoClient from './components/productInfo/ProductInfoClient'
import ProductGallery from './components/productGallery'
import TrendingProducts from '../../trendingProducts'
import LastViewedProducts from '../../lastViewedProducts'
import { openReviewsCount } from '@/const/product'
import ContainerPrimary from '@/components/containers/primary'
import ProductStickyHeaderClient from './components/ProductStickyHeaderClient'
import SimilarProduct from '../../similarProduct'
import { use } from 'react/canary';
import { useTranslations } from 'next-intl';

interface IProps {
    productSSR: GetProductBySlugResult
    product: Product | undefined
    suggestedInstance: SuggestedInstanceProps
    selectedInstance: SuggestedInstanceProps
    sellers: SuggestedInstanceProps[]
    highlights: Product['highlights']
    description: Product['description']
    fieldsValue: FieldsValueProduct[]
    faqList: TFaqItem[]
    videoLink?: string
}

export default function DesktopScreen({
    productSSR,
    product,
    suggestedInstance,
    selectedInstance,
    sellers,
    highlights,
    description,
    fieldsValue,
    faqList,
    videoLink,
}: IProps) {
    const t=useTranslations()
    const relatedSlug =
        product?.category?.hierarchyCategories &&
        product.category.hierarchyCategories.length > 1
            ? product.category.hierarchyCategories.slice(-2, -1)[0]?.slug || ''
            : ''

    return (
        <section className="relative hidden flex-col gap-16 pb-16 lg:flex">
            <ProductStickyHeaderClient
                productSSR={productSSR}
                isVisible={false}
            />

            <ContainerPrimary className="grid grid-cols-12 gap-6">
                <div className="col-span-12 pt-6">
                    <Breadcrumb
                        data={
                            product?.category?.hierarchyCategories?.map(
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
                        productSSR={productSSR}
                        productName={`${productSSR?.product?.name}  ${t('code')} ${productSSR?.product?.code}`}
                        galleries={
                            selectedInstance?.gallery ??
                            productSSR?.suggestedProductInstances[0].gallery ??
                            []
                        }
                    />

                    <ProductData
                        productName={product?.name || ''}
                        productCode={product?.code || ''}
                        highlights={highlights}
                        description={description}
                        fieldsValue={fieldsValue}
                        faqList={faqList}
                        videoLink={videoLink}
                    />

                    {sellers.length > 0 && <Sellers />}
                </div>

                <div id="left-container" className="col-span-5 pe-2">
                    <ProductInfoClient productSSR={productSSR} />
                </div>
            </ContainerPrimary>

            <RelatedProduct
                categorySlug={relatedSlug}
                productId={product?.id}
            />

            <TrendingProducts
                categorySlug={product?.category?.slug}
                categoryId={product?.categoryId}
            />

            <ProductReviews
                productSSR={productSSR}
                productInstanceSlug={suggestedInstance?.slug ?? ''}
                size={openReviewsCount}
            />

            <SimilarProduct
                categorySlug={product?.category?.slug}
                productId={product?.id}
            />

            <LastViewedProducts categorySlug={product?.category?.slug} />
        </section>
    )
}
