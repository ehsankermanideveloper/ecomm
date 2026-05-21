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
import ShowPrice from '@/components/showPrice'
import { Separator } from '@/components/ui/separator'
import { openReviewsCount } from '@/const/product'
import SimilarProduct from '../../similarProduct'
import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/skeleton'
import { Suspense } from 'react'
import { useTranslations } from 'next-intl'

const ButtonAddToCart = dynamic(
    () => import('@/components/buttons/addToCart'),
    {
        ssr: false,
        loading: () => <Skeleton className="h-12 w-[151px] rounded-xl" />,
    }
)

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

export default function MobileScreen({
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
    const t = useTranslations()
    const relatedSlug =
        product?.category?.hierarchyCategories &&
        product.category.hierarchyCategories.length > 1
            ? product.category.hierarchyCategories.slice(-2, -1)[0]?.slug || ''
            : ''

    return (
        <section className="flex flex-col gap-5 px-4 pb-16 lg:hidden">
            <ProductGallery
                productSSR={productSSR}
                productName={`${productSSR?.product?.name}  ${t('code')} ${productSSR?.product?.code}`}
                galleries={
                    selectedInstance?.gallery ??
                    productSSR?.product?.galleries ??
                    []
                }
            />

            <Breadcrumb
                data={
                    product?.category?.hierarchyCategories?.map((category) => ({
                        title: category.name,
                        url: `/search/${category.slug}`,
                    })) ?? []
                }
            />

            <ProductInfoClient productSSR={productSSR} />

            <ProductData
                productCode={product?.code || ''}
                productName={product?.name || ''}
                highlights={highlights}
                description={description}
                fieldsValue={fieldsValue}
                faqList={faqList}
                videoLink={videoLink}
            />

            {sellers.length > 0 && <Sellers />}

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

            <Separator />

            <SimilarProduct
                categorySlug={product?.category?.slug}
                productId={product?.id}
            />

            <LastViewedProducts categorySlug={product?.category?.slug} />

            <div className="fixed bottom-0 end-0 start-0 z-10 flex flex-col items-start gap-2 bg-base-white p-4 shadow-sm">
                <ShowPrice
                    price={selectedInstance?.formattedPrice}
                    className="text-base font-bold text-grayscale-950"
                />

                <ButtonAddToCart
                    showOutOfStuckText={
                        !(
                            productSSR?.suggestedProductInstances?.[0]?.amount >
                            0
                        )
                    }
                    className="w-fit px-4"
                />
            </div>
        </section>
    )
}
