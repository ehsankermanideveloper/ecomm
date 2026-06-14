'use client'

import Divider from '@/components/divider'
import Loading from '@/components/loading/Loading'
import ResponsiveModal from '@/components/modals/responsive-modal'
import type {
    ModalWriteReviewInitialProduct,
    ModalWriteReviewInitialReview,
} from '@/components/modals/writeReview'
import ModalWriteReview from '@/components/modals/writeReview'
import type { SuggestedInstanceProps } from '@/components/product/type'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import { Pagination } from '@/components/ui/pagination'
import { Rating } from '@/components/ui/rating'
import useResponsive from '@/lib/useResponsive'
import type { NewReviewWaitingItem } from '@/queries/reviews/useNewReviewsWaiting'
import useNewReviewsWaiting, {
    mapNewReviewItemToPrice,
} from '@/queries/reviews/useNewReviewsWaiting'
import useSubmitReviewRating from '@/queries/reviews/useSubmitReviewRating'
import { formatDateSafe } from '@/utils/date'
import { Messages2 } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { useState } from 'react'
import { toast } from 'react-toastify'

const PAGE_SIZE = 10

function itemToInitialProductData(
    item: NewReviewWaitingItem
): ModalWriteReviewInitialProduct {
    const pi = item?.productInstance
    const product = item?.product
    const store = item?.store

    const preview: Partial<SuggestedInstanceProps> = {
        id: pi?.id,
        title: pi?.title,
        name: `${product?.name} ${product?.code}`,
        gallery: product?.galleries?.map((g) => ({
            id: g?.id,
            file: { link: g?.file?.link },
        })) as SuggestedInstanceProps['gallery'],
        store:
            store?.name != null
                ? ({ name: store.name } as SuggestedInstanceProps['store'])
                : undefined,
        formattedPrice:
            pi?.formattedPrice as SuggestedInstanceProps['formattedPrice'],
        fieldsValue: pi?.fieldsValue?.map((fv, i) => ({
            id: String(i),
            fieldId: '',
            field: {
                name: fv?.field?.name ?? '',
                fieldName: '',
                affectPrice: false,
            },
            type: 'select' as const,
            options: [
                {
                    name: fv?.option?.name ?? fv?.option?.value ?? '',
                    value: fv?.option?.value ?? fv?.option?.name ?? '',
                },
            ],
            option: {
                name: fv?.option?.name ?? '',
                value: fv?.option?.value ?? '',
            },
        })) as SuggestedInstanceProps['fieldsValue'],
    }

    return {
        productInstanceId: pi?.id ?? '',
        productId: product?.id ?? '',
        preview,
    }
}

function mapWaitingReviewToInitialReviewData(
    item: NewReviewWaitingItem
): ModalWriteReviewInitialReview | undefined {
    const review = item.review
    if (!review) return undefined

    return {
        reviewId: review.id,
        rating: review.rating ? Number(review.rating) : undefined,
        // title: review.title,
        // content: review.content,
    }
}

function formatAttributes(item: NewReviewWaitingItem): string {
    const attrs = item?.productInstance?.fieldsValue ?? []
    return attrs
        .map((attr) => {
            const label = attr?.field?.name ?? ''
            const value =
                attr?.option?.name ?? attr?.option?.value ?? attr?.value ?? ''
            return label || value ? `${label}: ${value}` : ''
        })
        .filter(Boolean)
        .join(' — ')
}

export default function NewReviewTab({ searchValue = '' }: { searchValue?: string }) {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const locale = useLocale()
    const [currentPage, setCurrentPage] = useState(1)
    const [ratings, setRatings] = useState<Record<string, number>>({})

    const { products, size } = useNewReviewsWaiting({
        page: currentPage,
        size: PAGE_SIZE,
        search: searchValue,
    })
    const { mutateAsync: submitRating } = useSubmitReviewRating()
    const items = (products?.data?.result ?? []) as NewReviewWaitingItem[]
    const isLoading = products?.isPending ?? false
    const refetch = products?.refetch ?? (() => {})
    const pagination = products?.data?.pagination
    const totalItems = pagination?.total ?? 0
    const totalPages = Math.max(
        1,
        Math.ceil(totalItems / (pagination?.pageSize ?? size))
    )

    const handleRatingChange = async (
        item: NewReviewWaitingItem,
        value: number
    ) => {
        const id = item?.id ?? item?.productInstance?.id ?? ''
        const savedRating =
            item?.review?.rating != null ? Number(item.review.rating) : null
        const currentRating =
            savedRating != null && !Number.isNaN(savedRating)
                ? savedRating
                : ratings[id] ?? 0

        if (value === currentRating) return

        setRatings((prev) => ({ ...prev, [id]: value }))
        const orderItemId = item?.id
        if (!orderItemId) return

        try {
            const res = await submitRating({
                productId: null,
                orderItemId,
                rating: value,
            })
            if (res?.success) {
                refetch()
                const message =
                    typeof res?.snackbar?.message === 'string'
                        ? res.snackbar.message
                        : t('review-rating-saved')
                toast.success(message)
            } else {
                const errMsg =
                    typeof res?.snackbar?.message === 'string'
                        ? res.snackbar.message
                        : res?.error?.message ?? t('review-rating-error')
                toast.error(errMsg)
            }
        } catch {
            toast.error(t('review-rating-error'))
        }
    }

    if (isLoading) {
        return <Loading />
    }

    if (!items.length) {
        return (
            <p className="py-4 text-sm text-grayscale-600">
                {t('no-comments')}
            </p>
        )
    }

    return (
        <div className="flex flex-col">
            {items.map((item, index) => {
                const id =
                    item?.id ?? item?.productInstance?.id ?? String(index)
                const imageSrc =
                    item?.product?.galleries?.[0]?.file?.link ??
                    '/images/product/product-2.png'
                const productName = `${item?.product?.name}  ${t('code')} ${item?.product?.code}`
                const storeName = item?.store?.name ?? ''
                const slug = item?.productInstance?.slug ?? ''
                const priceForDisplay = mapNewReviewItemToPrice(item)
                const purchasedAt = formatDateSafe(item?.createdAt, locale)
                const attributesText = formatAttributes(item)
                const savedRating =
                    item?.review?.rating != null
                        ? Number(item.review.rating)
                        : null
                const displayRating =
                    savedRating != null && !Number.isNaN(savedRating)
                        ? savedRating
                        : ratings[id] ?? 0

                return (
                    <div key={id}>
                        {index > 0 && (
                            <Divider
                                className="my-3 w-full sm:my-4"
                                direction="horizontal"
                            />
                        )}
                        <div className="flex flex-col gap-3 py-3 sm:gap-4 sm:py-4 lg:flex-row lg:items-start lg:justify-between">
                            {/* بلوک محصول */}
                            <div className="flex flex-col gap-3 sm:gap-4">
                                <div className='flex min-w-0 flex-1 flex-row gap-3 sm:gap-4'>
                                <div className="h-[80px] w-[80px] flex-shrink-0 overflow-hidden rounded-lg bg-grayscale-100 sm:h-[100px] sm:w-[100px] lg:h-[120px] lg:w-[120px]">
                                     <Image
                   loading="lazy"
                                        src={imageSrc}
                                        alt={productName}
                                        width={120}
                                        height={120}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:gap-2">
                                    <p className="line-clamp-2 font-yakanEnNum text-sm font-normal text-grayscale-950 sm:text-base">
                                        {productName}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-grayscale-700">
                                        <span>{t('order-store-label')}</span>
                                        <span className="cursor-pointer font-medium text-warning-500 underline">
                                            {storeName}
                                        </span>
                                    </div>
                                    {attributesText ? (
                                        <p className="text-wrap text-xs text-grayscale-700">
                                            {attributesText}
                                        </p>
                                    ) : null}
                                    {priceForDisplay ? (
                                        <ShowPrice
                                            price={priceForDisplay}
                                            className="text-base font-semibold text-grayscale-950 sm:text-xl"
                                        />
                                    ) : null}
                                </div>
                                </div>
                                    <p className="text-xs text-grayscale-600 sm:hidden">
                                        {t('reviews-ratings-purchased-on', {
                                            date: purchasedAt,
                                        })}
                                    </p>
                            </div>

                            <div className="flex w-full flex-col gap-3 sm:gap-4 sm:pt-0 lg:w-[280px]">
                                <p className="hidden text-sm text-grayscale-600 sm:block">
                                    {t('reviews-ratings-purchased-on', {
                                        date: purchasedAt,
                                    })}
                                </p>
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-nowrap text-sm text-grayscale-950">
                                        {t('reviews-ratings-rate-it')}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <Rating
                                            value={displayRating}
                                            max={5}
                                            readOnly={false}
                                            size={24}
                                            className="flex-row"
                                            onChange={(value) =>
                                                handleRatingChange(item, value)
                                            }
                                        />
                                        {displayRating > 0 && (
                                            <span className="text-sm text-grayscale-950">
                                                {displayRating}/5
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <ResponsiveModal
                                    modalName={
                                        isDesktop
                                            ? undefined
                                            : t('writeAReview')
                                    }
                                    mobileBodyScroll
                                    trigger={
                                        <Button
                                            className="flex w-[80%] md:w-full items-center justify-center gap-2 bg-primary-600 py-2.5 text-sm text-white hover:bg-primary-700"
                                            size="sm"
                                        >
                                            <Messages2
                                                size={20}
                                                className="flex-shrink-0"
                                            />
                                            <span>{t('writeAReview')}</span>
                                        </Button>
                                    }
                                    className="max-w-2xl p-0"
                                    contentClassName="flex flex-col p-2"
                                    desktopWidth="max-w-2xl"
                                >
                                    {({ handleClose }) => (
                                        <ModalWriteReview
                                            slug={slug}
                                            reviewTarget="orderItem"
                                            orderItemId={item?.id ?? ''}
                                            maxImages={3}
                                            isDesktop={isDesktop}
                                            initialReviewData={mapWaitingReviewToInitialReviewData(
                                                item
                                            )}
                                            initialProductData={itemToInitialProductData(
                                                item
                                            )}
                                            onClose={() => {
                                                refetch()
                                                handleClose()
                                            }}
                                        />
                                    )}
                                </ResponsiveModal>
                            </div>
                        </div>
                    </div>
                )
            })}
            {totalPages > 1 && (
                <div className="mt-6 flex justify-center">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            )}
        </div>
    )
}
