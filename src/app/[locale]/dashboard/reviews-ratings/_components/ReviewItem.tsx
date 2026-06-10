'use client'

import Divider from '@/components/divider'
import ShowPrice from '@/components/showPrice'
import { Badge } from '@/components/ui/badge'
import { Rating } from '@/components/ui/rating'
import { ResponsiveMenu } from '@/components/ui/responsive-menu'
import type { UserReviewsResultType } from '@/queries/reviews/useUserReviews'
import { formatDateSafe } from '@/utils/date'
import { ArrowDown2, ArrowUp2, More, Trash } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { useState } from 'react'
import { getVariantBadgeClassName } from '../../order/_utils/variantUtils'
import {
    formatReviewAttributes,
    getReviewDisplayPrice,
} from '../_utils/ReviewMappers'

const MAX_PREVIEW_LENGTH = 120

interface ReviewItemProps {
    review: UserReviewsResultType
    isFirst: boolean
    onDelete: (review: UserReviewsResultType) => void
    onImageClick: (images: string[], index: number) => void
}

export function ReviewItem({
    review,
    isFirst,
    onDelete,
    onImageClick,
}: ReviewItemProps) {
    const t = useTranslations()
    const locale = useLocale()
    const [expanded, setExpanded] = useState(false)

  
    const reviewText = review.content ?? ''
    const showToggle = reviewText.length > MAX_PREVIEW_LENGTH
    const displayedText =
        expanded || !showToggle
            ? reviewText
            : reviewText.slice(0, MAX_PREVIEW_LENGTH) + '...'

    const productName = `${review?.product?.name}  ${t('code')} ${review?.product?.code}`
    const productImage =
        review.product?.galleries?.[0]?.file?.link ??
        '/images/product/product-2.png'
    const reviewImages =
        review.galleries
            ?.map((g) => g.file?.link)
            .filter((img): img is string => Boolean(img)) ?? []
    const reviewDate = review.createdAt
        ? formatDateSafe(review.createdAt, locale)
        : ''
    const ratingValue = Number(review.rating ?? 0) || 0
    const productPrice = getReviewDisplayPrice(review)
    const reviewMeta =
        formatReviewAttributes(review) ||
        review.tags?.filter(Boolean).join(' — ')

    return (
        <>
            {!isFirst && (
                <Divider className="my-6 w-full" direction="horizontal" />
            )}
            <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-start lg:justify-between lg:gap-20">
                {/* Product Card */}
                <div className="flex flex-1 flex-row gap-4">
                    <div className="h-[120px] w-[120px] flex-shrink-0 overflow-hidden rounded-lg bg-grayscale-100">
                         <Image
                   loading="lazy"
                            src={productImage}
                            alt={productName}
                            width={120}
                            height={120}
                            className="h-full w-full object-cover"
                        />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <p className="line-clamp-2 font-yakanEnNum text-base font-normal text-grayscale-950">
                            {productName}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-grayscale-700">
                            <span>{t('order-store-label')}</span>
                            <span className="cursor-pointer font-medium text-warning-500 underline">
                                {review.store?.name ?? '-'}
                            </span>
                        </div>
                        {reviewMeta && (
                            <p className="text-xs text-grayscale-700">
                                {reviewMeta}
                            </p>
                        )}
                        {productPrice && (
                            <ShowPrice
                                price={productPrice}
                                className="text-xl font-semibold text-grayscale-950"
                            />
                        )}
                    </div>
                </div>

                {/* Review Content */}
                <div className="flex w-full flex-1 flex-col gap-2 lg:min-w-[280px]">
                    <div>
                        <Badge
                            className={getVariantBadgeClassName(
                                review?.statusMetadata?.variant
                            )}
                        >
                            {review?.statusMetadata?.title}
                        </Badge>
                    </div>
                    <div className="flex items-start justify-between gap-2">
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
                                    label: t('comment-delete'),
                                    icon: (
                                        <Trash
                                            size={18}
                                            className="text-error-600"
                                        />
                                    ),
                                    className: 'text-error-600',
                                    onClick: () => onDelete(review),
                                },
                            ]}
                            showIconsOnDesktop={false}
                            className="flex items-center gap-2 rounded-lg bg-grayscale-100 p-2 hover:bg-grayscale-50"
                        />
                    </div>

                    <p className="text-sm text-grayscale-600">{reviewDate}</p>

                    {review.title && (
                        <p className="text-base font-semibold text-grayscale-950">
                            {review.title}
                        </p>
                    )}

                    <p className="text-sm text-grayscale-800">
                        {displayedText}
                    </p>

                    {/* Review Images */}
                    {reviewImages.length > 0 && (
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-grayscale-600">
                                {t('reviews-images')}
                            </span>
                            <div className="flex items-center gap-2">
                                {reviewImages.map((src, i) => (
                                    <div
                                        key={i}
                                        className="relative flex h-14 w-14 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-grayscale-200 bg-grayscale-200 p-2"
                                        onClick={() =>
                                            onImageClick(reviewImages, i)
                                        }
                                    >
                                         <Image
                   loading="lazy"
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

                    {/* Show More/Less Toggle */}
                    {showToggle && (
                        <div className="mt-auto flex w-full justify-center pt-2">
                            <button
                                type="button"
                                onClick={() => setExpanded((prev) => !prev)}
                                className="flex w-fit items-center gap-1 text-sm font-medium text-primary-600 hover:underline"
                            >
                                {expanded ? (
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
        </>
    )
}
