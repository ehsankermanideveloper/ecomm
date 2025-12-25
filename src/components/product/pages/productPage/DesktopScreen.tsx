import { useState, useEffect, useMemo } from 'react'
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
import { openReviewsCount } from '@/const/product'
import ContainerPrimary from '@/components/containers/primary'
import ProductStickyHeader from './components/ProductStickyHeader'
import SimilarProduct from '../../similarProduct'

interface IProps {
    productSSR?: GetProductBySlugResult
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
    const [isStickyVisible, setIsStickyVisible] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsStickyVisible(window.scrollY > 120)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const relatedSlug = useMemo(() => {
        let allSlugs = product?.category?.hierarchyCategories ?? []
        return allSlugs.length > 1 ? allSlugs.slice(-2, -1)[0]?.slug : ''
    }, [product])

    return (
        <section className="relative hidden flex-col gap-16 pb-16 lg:flex">
            <ProductStickyHeader isVisible={isStickyVisible} />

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
                        galleries={
                            selectedInstance?.gallery ??
                            productSSR?.suggestedProductInstances[0].gallery ??
                            []
                        }
                    />

                    <ProductData
                        productName={product?.name || ''}
                        highlights={highlights}
                        description={description}
                        fieldsValue={fieldsValue}
                        faqList={faqList}
                        videoLink={videoLink}
                    />

                    {sellers.length > 0 && <Sellers />}
                </div>

                <div id="left-container" className="col-span-5 pe-2">
                    <ProductInfo productSSR={productSSR} />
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
