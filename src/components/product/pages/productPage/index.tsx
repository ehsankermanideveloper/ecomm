import Breadcrumb from '@/components/breadcrumb'
import ContainerPrimary from '@/components/containers/primary'
import {
    FieldsValueProduct,
    Product,
    SuggestedInstanceProps,
} from '@/components/product/type'
import ShowPrice from '@/components/showPrice'
import { Skeleton } from '@/components/ui/skeleton'
import { openReviewsCount } from '@/const/product'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
import dynamic from 'next/dynamic'
import LastViewedProducts from '../../lastViewedProducts'
import RelatedProduct from '../../relatedProduct'
import SimilarProduct from '../../similarProduct'
import TrendingProducts from '../../trendingProducts'
import ProductReviews from '../productReviews'
import ProductData from './components/productData'
import ProductGallery from './components/productGallery'
import ProductInfoClient from './components/productInfo/ProductInfoClient'
import ProductStickyHeaderClient from './components/ProductStickyHeaderClient'
import Sellers from './components/sellers'
import { BreadcrumbSSR } from '@/components/breadcrumb/BreadcrumbSSR'
const ButtonAddToCart = dynamic(
    () => import('@/components/buttons/addToCart'),
    {
        ssr: false,
        loading: () => <Skeleton className="h-12 w-[151px] rounded-xl" />,
    }
)

interface IProps {
    productSSR?: GetProductBySlugResult
}

export default function ProductPage({ productSSR }: IProps) {
    const product = productSSR?.product
    const suggestedInstance = (productSSR
        ?.suggestedProductInstances?.[0] as SuggestedInstanceProps) || {
        fieldsValue: [],
        gallery: [],
        slug: '',
        formattedPrice: {
            fixed: { value: 0, currency: { name: 'AFN', symbol: 'AFN' } },
            min: null,
            max: null,
        },
        amount: 0,
        id: '',
        title: '',
        name: '',
        uniqueSlug: '',
        price: 0,
        priceUpdatedAt: null,
        store: {
            id: '',
            name: '',
            slug: '',
            description: { html: '' },
            storeSalesCount: 0,
            storeActiveProducts: 0,
            address: {
                isActive: false,
                id: '',
                city: { id: '', name: '' },
                state: { isActive: false, id: '', name: '' },
                country: { id: '', name: '' },
            },
        },
        isInFavoriteWishlist: false,
        sku: null,
        productIdentifier: null,
    }
    const selectedInstance = suggestedInstance
    const sellers =
        productSSR?.suggestedProductInstances?.filter(
            (s) =>
                s.store.id !==
                productSSR?.suggestedProductInstances?.[0]?.store?.id
        ) ?? []

    const highlights: Product['highlights'] = product?.highlights || []
    const description: Product['description'] = product?.description || {
        html: '',
    }
    const fieldsValue: FieldsValueProduct[] =
        suggestedInstance?.fieldsValue || []
    const videoLink = product?.videoEmbedCode || ''

    const relatedSlug =
        product?.category?.hierarchyCategories &&
        product.category.hierarchyCategories.length > 1
            ? product.category.hierarchyCategories.slice(-2, -1)[0]?.slug || ''
            : ''

    const breadcrumbData =
        product?.category?.hierarchyCategories?.map((category) => ({
            title: category.name,
            url: `/search/${category.slug}`,
        })) ?? []

    return (
        <div className="relative flex flex-col gap-6 lg:pb-6">
            <ProductStickyHeaderClient isVisible={false} />

            <div className="mx-auto grid w-full max-w-[82rem] grid-cols-12 gap-6 max-xl:px-4">
                <div className="col-span-12 pt-6">
                    <Breadcrumb data={breadcrumbData} />
                </div>

                <section
                    className="col-span-12 lg:col-span-7"
                    aria-label="Product gallery"
                >
                    <ProductGallery
                        galleries={
                            selectedInstance?.gallery ??
                            productSSR?.suggestedProductInstances[0].gallery ??
                            []
                        }
                    />
                </section>

                <section
                    className="col-span-12 pe-2 lg:col-span-5"
                    aria-label="Product purchase information"
                >
                    <ProductInfoClient productSSR={productSSR} />
                </section>

                <section
                    className="col-span-12 lg:col-span-7"
                    aria-label="Product details"
                >
                    <ProductData
                        productName={product?.name || ''}
                        highlights={highlights}
                        description={description}
                        fieldsValue={fieldsValue}
                        faqList={[]}
                        videoLink={videoLink}
                    />

                    {sellers.length > 0 && <Sellers />}
                </section>
            </div>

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

            <div className="fixed bottom-0 end-0 start-0 z-10 flex flex-col items-start gap-2 bg-base-white p-4 shadow-sm lg:hidden">
                <ShowPrice
                    price={selectedInstance?.formattedPrice}
                    className="text-base font-bold text-grayscale-950"
                />

                <ButtonAddToCart className="w-fit px-4" />
            </div>
        </div>
    )
}
