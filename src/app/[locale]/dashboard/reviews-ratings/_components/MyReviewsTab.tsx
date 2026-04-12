'use client'

import ReviewsEmptyIcon from '@/components/icons/reviewsEmpty'
import Divider from '@/components/divider'
import Loading from '@/components/loading/Loading'
import ConfirmModal from '@/components/modals/confirm-modal'
import ResponsiveModal from '@/components/modals/responsive-modal'
import ModalWriteReview, {
    type ModalWriteReviewInitialProduct,
    type ModalWriteReviewInitialReview,
} from '@/components/modals/writeReview'
import { SuggestedInstanceProps } from '@/components/product/type'
import { Button } from '@/components/ui/button'
import ShowPrice from '@/components/showPrice'
import type { FormattedPrice } from '@/queries/types'
import { Rating } from '@/components/ui/rating'
import { ResponsiveMenu } from '@/components/ui/responsive-menu'
import { Pagination } from '@/components/ui/pagination'
import { ArrowDown2, ArrowUp2, More, Refresh2, Trash } from 'iconsax-react'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'
import deleteReview from '@/queries/reviews/deleteReview'
import useUserReviews, {
    type UserReviewsResultType,
} from '@/queries/reviews/useUserReviews'
import { formatDateSafe } from '@/utils/date'
import useResponsive from '@/lib/useResponsive'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'

const MAX_PREVIEW_LENGTH = 120

const PAGE_SIZE = 10

function mapReviewFieldsValueToSuggestedFields(
    review: UserReviewsResultType
): SuggestedInstanceProps['fieldsValue'] {
    return (
        review.productInstance?.fieldsValue?.map((fieldValue, index) => ({
            id: fieldValue?.id ?? String(index),
            fieldId: fieldValue?.fieldId ?? fieldValue?.field?.id ?? '',
            field: {
                name: fieldValue?.field?.name ?? '',
                fieldName: fieldValue?.field?.fieldName ?? '',
                affectPrice: fieldValue?.field?.affectPrice ?? false,
            },
            value: fieldValue?.value ?? fieldValue?.option?.value ?? '',
            type:
                fieldValue?.type === 'color' ||
                fieldValue?.type === 'multi_select' ||
                fieldValue?.type === 'text'
                    ? fieldValue.type
                    : 'select',
            options: [
                {
                    name:
                        fieldValue?.option?.name ??
                        fieldValue?.option?.value ??
                        fieldValue?.value ??
                        '',
                    value:
                        fieldValue?.option?.value ??
                        fieldValue?.option?.name ??
                        fieldValue?.value ??
                        '',
                },
            ],
            option: {
                name:
                    fieldValue?.option?.name ??
                    fieldValue?.option?.value ??
                    fieldValue?.value ??
                    '',
                value:
                    fieldValue?.option?.value ??
                    fieldValue?.option?.name ??
                    fieldValue?.value ??
                    '',
            },
        })) ?? []
    )
}

function formatReviewAttributes(review: UserReviewsResultType): string {
    const attrs = review.productInstance?.fieldsValue ?? []

    return attrs
        .map((attr) => {
            const label = attr?.field?.name ?? ''
            const value =
                attr?.option?.name ?? attr?.option?.value ?? attr?.value ?? ''
            return label || value ? `${label}: ${String(value).trim()}` : ''
        })
        .filter(Boolean)
        .join(' — ')
}

function getReviewDisplayPrice(
    review: UserReviewsResultType
): FormattedPrice | undefined {
    const orderItemPrice = mapReviewPriceToFormattedPrice(
        review.orderItem?.totalPrice
    )
    if (orderItemPrice) return orderItemPrice

    const productPrice = mapReviewPriceToFormattedPrice(review.product?.price)
    if (!productPrice) return undefined

    // In my-reviews cards, a product-level min price should be shown as the display price.
    if (!productPrice.fixed && productPrice.min) {
        return {
            ...productPrice,
            fixed: productPrice.min,
        }
    }

    return productPrice
}

function mapReviewToInitialProductData(
    review: UserReviewsResultType
): ModalWriteReviewInitialProduct {
    const preview: Partial<SuggestedInstanceProps> = {
        id: review.product?.id ?? review.productInstance?.id ?? '',
        title:
            review.productInstance?.title ??
            review.product?.name ??
            review.product?.modelName ??
            '',
        name:
            review.productInstance?.name ??
            review.product?.name ??
            review.product?.modelName ??
            '',
        gallery: review.product?.galleries?.map((gallery, index) => ({
            id: gallery?.id ?? String(index),
            file: {
                link: gallery?.file?.link ?? '',
            },
        })) as SuggestedInstanceProps['gallery'],
        store:
            review.store?.name != null
                ? ({
                      name: review.store.name,
                  } as SuggestedInstanceProps['store'])
                : undefined,
        fieldsValue: mapReviewFieldsValueToSuggestedFields(review),
        formattedPrice:
            (getReviewDisplayPrice(
                review
            ) as SuggestedInstanceProps['formattedPrice']) ?? undefined,
    }

    return {
        productInstanceId:
            review.product?.id ?? review.productInstance?.id ?? '',
        productId: review.product?.id ?? '',
        preview,
    }
}

function mapReviewToInitialReviewData(
    review: UserReviewsResultType
): ModalWriteReviewInitialReview | undefined {
    if (!review.id) return undefined

    return {
        reviewId: review.id,
        title: review.title ?? '',
        content: review.content ?? '',
        rating: Number(review.rating ?? 0) || 0,
        positivePoints: review.positivePoints ?? [],
        negativePoints: review.negativePoints ?? [],
        tags: review.tags ?? [],
        isAnonymous: review.isAnonymous ?? false,
    }
}

function mapReviewPriceToFormattedPrice(
    price?: {
        min?: {
            value?: number
            currency?: { name?: string; symbol?: string }
        } | null
        max?: {
            value?: number
            currency?: { name?: string; symbol?: string }
        } | null
        fixed?: {
            value?: number
            currency?: { name?: string; symbol?: string }
        } | null
    } | null
): FormattedPrice | undefined {
    if (!price) return undefined

    const mapItem = (
        item?: {
            value?: number
            currency?: { name?: string; symbol?: string }
        } | null
    ) =>
        item?.value != null
            ? {
                  value: item.value,
                  currency: {
                      name: item.currency?.name ?? '',
                      symbol: item.currency?.symbol ?? '',
                  },
              }
            : null

    const fixed = mapItem(price.fixed)
    const min = mapItem(price.min)
    const max = mapItem(price.max)

    if (!fixed && !min && !max) return undefined

    return {
        fixed,
        min,
        max,
    }
}

export default function MyReviewsTab() {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const locale = useLocale()
    const queryClient = useQueryClient()
    const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())
    const [currentPage, setCurrentPage] = useState(1)
    const [editingReview, setEditingReview] =
        useState<UserReviewsResultType | null>(null)
    const [deletingReview, setDeletingReview] =
        useState<UserReviewsResultType | null>(null)
    const { data, isPending } = useUserReviews({
        page: currentPage,
        size: PAGE_SIZE,
    })
    const deleteReviewMutation = useMutation({
        mutationKey: ['delete-review'],
        mutationFn: deleteReview,
    })

    const reviews = data?.result ?? []
    const totalItems = data?.pagination?.total ?? 0
    const totalPages = Math.max(
        1,
        Math.ceil(totalItems / (data?.pagination?.pageSize ?? PAGE_SIZE))
    )

    const toggleExpand = (id: string) => {
        setExpandedIds((prev) => {
            const next = new Set(prev)
            if (next.has(id)) next.delete(id)
            else next.add(id)
            return next
        })
    }

    if (isPending) {
        return <Loading />
    }

    const hasReviews = reviews.length > 0

    if (!hasReviews) {
        return (
            <div className="flex flex-col items-center justify-center gap-4 py-8">
                <ReviewsEmptyIcon width={250} height={200} />
                <p className="text-center text-2xl font-semibold text-grayscale-950">
                    {t('reviews-empty-title')}
                </p>
                <p className="text-center text-sm font-normal text-grayscale-700">
                    {t('reviews-empty-description')}
                </p>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-6">
            <ResponsiveModal
                open={!!editingReview}
                onClose={() => setEditingReview(null)}
                onOpenChange={(open) => {
                    if (!open) setEditingReview(null)
                }}
                modalName={
                    isDesktop ? undefined : t('comment-edit')
                }
                className="max-w-2xl p-0"
                contentClassName="flex flex-col h-full min-h-0"
                desktopWidth="max-w-2xl"
            >
                {({ handleClose }) =>
                    editingReview ? (
                        <ModalWriteReview
                            slug=""
                            mode="edit"
                            isDesktop={isDesktop}
                            initialProductData={mapReviewToInitialProductData(
                                editingReview
                            )}
                            initialReviewData={mapReviewToInitialReviewData(
                                editingReview
                            )}
                            onClose={() => {
                                setEditingReview(null)
                                handleClose()
                            }}
                        />
                    ) : null
                }
            </ResponsiveModal>
            <ConfirmModal
                open={!!deletingReview}
                onOpenChange={(open) => {
                    if (!open) {
                        setDeletingReview(null)
                    }
                }}
                icon={
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-error-50 text-error-600">
                        <Trash
                            size={20}
                            className="h-9 w-9 rounded-full bg-error-100 p-1.5"
                        />
                    </div>
                }
                title="حذف نظر"
                description="آیا از حذف این نظر از لیست نظرات خود مطمئن هستید؟"
                cancelText={t('cancel')}
                confirmText="حذف نظر"
                isConfirming={deleteReviewMutation.isPending}
                onConfirm={() => {
                    if (!deletingReview?.id) {
                        toast.error(t('message-wrong'))
                        return
                    }

                    deleteReviewMutation.mutate(deletingReview.id, {
                        onSuccess: (res) => {
                            if (res.success) {
                                toast.success(res?.snackbar?.message)
                                queryClient.invalidateQueries({
                                    queryKey: ['user-reviews'],
                                })
                                setDeletingReview(null)
                            } else {
                                toast.error(res?.snackbar?.message)
                            }
                        },
                        onError: () => {
                            toast.error(t('message-wrong'))
                        },
                    })
                }}
                className="max-w-[480px]"
            />
            <div className="flex flex-col">
                {reviews.map((entry, index) => {
                    const entryId = entry.id ?? String(index)
                    const isExpanded = expandedIds.has(entryId)
                    const reviewText = entry.content ?? ''
                    const showToggle = reviewText.length > MAX_PREVIEW_LENGTH
                    const productName =
                        entry.productInstance?.title ??
                        entry.product?.name ??
                        entry.product?.modelName ??
                        ''
                    const productImage =
                        entry.product?.galleries?.[0]?.file?.link ??
                        '/images/product/product-2.png'
                    const reviewImages =
                        entry.galleries
                            ?.map((gallery) => gallery.file?.link)
                            .filter((image): image is string =>
                                Boolean(image)
                            ) ?? []
                    const reviewDate = entry.createdAt
                        ? formatDateSafe(entry.createdAt, locale)
                        : ''
                    const ratingValue = Number(entry.rating ?? 0) || 0
                    const productPrice = getReviewDisplayPrice(entry)
                    const reviewMeta =
                        formatReviewAttributes(entry) ||
                        entry.tags?.filter(Boolean).join(' — ')

                    return (
                        <div key={entryId}>
                            {index > 0 && (
                                <Divider
                                    className="my-6 w-full"
                                    direction="horizontal"
                                />
                            )}
                            <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-start lg:justify-between lg:gap-20">
                                {/* کارت محصول (همان ساختار تب ثبت نظر جدید) */}
                                <div className="flex flex-1 flex-row gap-4">
                                    <div className="h-[120px] w-[120px] flex-shrink-0 overflow-hidden rounded-lg bg-grayscale-100">
                                        <Image
                                            src={productImage}
                                            alt={productName}
                                            width={120}
                                            height={120}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                                        <p className="line-clamp-2 text-base font-normal text-grayscale-950">
                                            {productName}
                                        </p>
                                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-grayscale-700">
                                            <span>
                                                {t('order-store-label')}
                                            </span>
                                            <span className="cursor-pointer font-medium text-warning-500 underline">
                                                {entry.store?.name ?? '-'}
                                            </span>
                                        </div>
                                        {reviewMeta ? (
                                            <p className="text-xs text-grayscale-700">
                                                {reviewMeta}
                                            </p>
                                        ) : null}
                                        {productPrice ? (
                                            <ShowPrice
                                                price={productPrice}
                                                className="text-xl font-semibold text-grayscale-950"
                                            />
                                        ) : null}
                                    </div>
                                </div>

                                {/* بلوک نظر + پاسخ فروشنده */}
                                <div className="flex w-full flex-1 flex-col gap-2 lg:min-w-[280px]">
                                    {/* ردیف بالا: آواتار + منو */}
                                    <div className="flex items-start justify-between gap-2">
                                        {/* امتیاز (ستاره‌ها + عدد) */}
                                        <div className="flex items-center gap-3">
                                            <Rating
                                                value={ratingValue}
                                                max={5}
                                                readOnly
                                                size={24}
                                                className="flex-row"
                                            />
                                            <span className="text-base font-semibold text-grayscale-950">
                                                {ratingValue}/۵
                                            </span>
                                        </div>
                                        <ResponsiveMenu
                                            trigger={
                                                <More
                                                    size={18}
                                                    className="rotate-90 text-grayscale-900"
                                                />
                                            }
                                            menuItems={[
                                                {
                                                    label: t('comment-edit'),
                                                    icon: (
                                                        <Refresh2 size={18} />
                                                    ),
                                                    onClick: () =>
                                                        setEditingReview(entry),
                                                },
                                                {
                                                    label: t('comment-delete'),
                                                    icon: (
                                                        <Trash
                                                            size={18}
                                                            className="text-error-600"
                                                        />
                                                    ),
                                                    className: 'text-error-600',
                                                    onClick: () =>
                                                        setDeletingReview(
                                                            entry
                                                        ),
                                                },
                                            ]}
                                            showIconsOnDesktop={false}
                                            className="flex items-center gap-2 rounded-lg bg-grayscale-100 p-2 hover:bg-grayscale-50"
                                        />
                                    </div>

                                    <p className="text-sm text-grayscale-600">
                                        {reviewDate}
                                    </p>

                                    {entry.title ? (
                                        <p className="text-base font-semibold text-grayscale-950">
                                            {entry.title}
                                        </p>
                                    ) : null}

                                    <p className="text-sm text-grayscale-800">
                                        {isExpanded || !showToggle
                                            ? reviewText
                                            : reviewText.slice(
                                                  0,
                                                  MAX_PREVIEW_LENGTH
                                              ) + '...'}
                                    </p>

                                    {/* تصاویر نظر */}
                                    {reviewImages.length > 0 && (
                                        <div className="flex flex-col gap-1">
                                            <span className="text-xs text-grayscale-600">
                                                {t('reviews-images')}
                                            </span>
                                            <div className="flex items-center gap-2">
                                                {reviewImages.map((src, i) => (
                                                    <div
                                                        key={i}
                                                        className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-lg border border-grayscale-200 bg-grayscale-200 p-2"
                                                    >
                                                        <Image
                                                            src={src}
                                                            width={48}
                                                            height={48}
                                                            alt=""
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* پاسخ فروشنده — وقتی نظر باز است یا متن کوتاه است (بدون دکمه بیشتر/کمتر) نمایش داده می‌شود */}
                                    {/* {entry.sellerResponse && (isExpanded || !showToggle) && (
                                        <div className="rounded-lg border border-grayscale-200 bg-grayscale-50 p-4">
                                            <p className="mb-1 text-sm font-medium text-grayscale-950">
                                                {t('reviews-seller-response')}
                                            </p>
                                            <p className="mb-2 text-xs text-grayscale-600">
                                                {entry.sellerResponse.date}
                                            </p>
                                            <p className="text-sm text-grayscale-700">
                                                {entry.sellerResponse.text}
                                            </p>
                                        </div>
                                    )} */}

                                    {/* دکمه بیشتر/کمتر — شناور در پایین، دقیقاً وسط باکس */}
                                    {showToggle && (
                                        <div className="mt-auto flex w-full justify-center pt-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    toggleExpand(entryId)
                                                }
                                                className="flex w-fit items-center gap-1 text-sm font-medium text-primary-600 hover:underline"
                                            >
                                                {isExpanded ? (
                                                    <>
                                                        {t('showLess')}
                                                        <ArrowUp2 size={16} />
                                                    </>
                                                ) : (
                                                    <>
                                                        {t('showMore')}
                                                        <ArrowDown2 size={16} />
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            {totalPages > 5 && (
                <div className="mt-4 flex justify-center">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                        siblingCount={2}
                        boundaryCount={1}
                    />
                </div>
            )}
        </div>
    )
}
