'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

import ContainerPrimary from '@/components/containers/primary'
import ProductReviews from '@/components/product/pages/productReviews'
import ShowPrice from '@/components/showPrice'
import ShowRate from '@/components/showRate'
import { Button } from '@/components/ui/button'
import useReviewRating from '@/hooks/useReviewRating'
import { GetProductBySlugResult } from '@/queries/product/useProductData'
import { useQuery } from '@tanstack/react-query'
import { getProductData } from '@/queries/product/getProductData'

export default function ReviewPageComponent({
    slug,
}: {
    slug: string
    productSSR?: GetProductBySlugResult
}) {
    const t = useTranslations()
    const router = useRouter()

    const dataReview = useReviewRating(slug)

    const { data: product } = useQuery({
        queryKey: ['reviews', slug],
        queryFn: async () => await getProductData({ slug, locale: 'en' }),
    })
    const productSSR = product?.result

    const selectedInstanceSSR = productSSR?.suggestedProductInstances?.[0]
    return (
        <>
            <ContainerPrimary className="hidden lg:block">
                <div className="mt-4 flex gap-4 rounded-3xl bg-grayscale-50 p-4">
                    <Image
                        loading="lazy"
                        className="rounded-2xl border border-grayscale-200 bg-[#F2F2F2]"
                        src={
                            selectedInstanceSSR?.gallery?.[0]?.file?.link ?? ''
                        }
                        alt={
                            selectedInstanceSSR?.gallery?.[0]?.file?.altText ??
                            ''
                        }
                        width={160}
                        height={160}
                    />

                    <div className="flex flex-1 flex-col gap-2">
                        <span className="text-md line-clamp-2 font-semibold text-grayscale-950">
                            {productSSR?.product?.name&&`${productSSR?.product?.name} ${t('code')} ${productSSR?.product?.code}`}
                        </span>

                        {/* <span className="line-clamp-2 text-sm text-grayscale-700">
                            {`${productSSR?.product?.name} ${t('code')} ${productSSR?.product?.code}`}
                        </span> */}

                        <ShowRate
                            rate={dataReview?.result?.avg ?? 0}
                            total={dataReview?.result?.total ?? 0}
                        />

                        <div className="flex items-center">
                            <span className="text-sm font-semibold text-grayscale-700">
                                {t('upc-id')}:
                            </span>
                            <span className="text-sm font-semibold text-grayscale-950">
                                {/* {product?.code} */}
                            </span>
                        </div>

                        <ShowPrice
                            className="text-lg font-bold"
                            price={selectedInstanceSSR?.formattedPrice}
                        />
                    </div>

                    <Button
                        variant="outline"
                        className="text-grayscale-700"
                        onClick={() => router.push('/')}
                    >
                        {t('back-to-home')}
                    </Button>
                </div>
            </ContainerPrimary>

            {/* <div className="mt-3 flex items-center justify-between px-4 lg:hidden">
                <button className="text-grayscale-950">
                    <ArrowRight size="32" />
                </button>
                <span className="text-lg font-semibold text-grayscale-950">
                    {t('user-reviews')}
                </span>
                <div className="size-8" />
            </div> */}

            <ProductReviews
                productSSR={productSSR}
                className="mt-3 lg:mt-10"
                productInstanceSlug={slug ?? ''}
            />
        </>
    )
}
