'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'

import Breadcrumb from '@/components/breadcrumb'
import ContainerPrimary from '@/components/containers/primary'
import ProductReviews from '@/components/product/pages/productReviews'
import useProductData from '@/queries/product/useProductData'
import ShowPrice from '@/components/showPrice'
import ShowRate from '@/components/showRate'
import useReviewRating from '@/hooks/useReviewRating'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'iconsax-react'

export default async function ReviewsPage({
    params,
}: {
    params: { slug: string }
}) {
    const { slug } = params

    const t = useTranslations()
    const router = useRouter()

    const { product, selectedInstance } = useProductData()
    const dataReview = useReviewRating(slug)

    return (
        <>
            <ContainerPrimary className="hidden lg:block">
                <Breadcrumb
                    className="my-6"
                    data={
                        product?.category?.hiararchyCategories?.map(
                            (category) => ({
                                title: category.name,
                                url: `/search/${category.slug}`,
                            })
                        ) ?? []
                    }
                />

                <div className="flex gap-4 rounded-3xl bg-grayscale-50 p-4">
                    <Image
                        className="rounded-2xl border border-grayscale-200 bg-[#F2F2F2]"
                        src={selectedInstance?.gallery?.[0]?.file?.link ?? ''}
                        alt={product?.name || ''}
                        width={160}
                        height={160}
                    />

                    <div className="flex flex-1 flex-col gap-2">
                        <span className="text-md line-clamp-2 font-semibold text-grayscale-950">
                            {selectedInstance?.title}
                        </span>

                        <span className="line-clamp-2 text-sm text-grayscale-700">
                            {selectedInstance?.name}
                        </span>

                        <ShowRate
                            rate={dataReview?.result?.avg ?? 0}
                            total={dataReview?.result?.total ?? 0}
                        />

                        <div className="flex items-center">
                            <span className="text-sm font-semibold text-grayscale-700">
                                {t('upc-id')}:
                            </span>
                            <span className="text-sm font-semibold text-grayscale-950">
                                {product?.code}
                            </span>
                        </div>

                        <ShowPrice
                            className="text-lg font-bold"
                            price={selectedInstance?.formattedPrice}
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
                className="mt-3 lg:mt-10"
                productInstanceSlug={slug ?? ''}
            />
        </>
    )
}
