'use server'
import { Avatar } from '@/components/avatar'
import ShowItemProperties from '@/components/checkout/cart/components/ShowItemProperties'
import Image from '@/components/image'
import LikeDislike from '@/components/product/pages/productReviews/LikeDislike'
import ReviewCount from '@/components/product/reviewCount'
import { Locale } from '@/i18n/routing'
import { formatDate } from '@/lib/formateDate'
import { cn } from '@/lib/utils'
import { User } from 'iconsax-react'
import { getLocale, getTranslations } from 'next-intl/server'
import dynamic from 'next/dynamic'
import { IReviews } from '../../_api'

const MoreLessContent = dynamic(() =>
    import('@/components/more-less-content').then((mod) => mod.MoreLessContent)
)

interface ICommentCart {
    className?: string
    review?: IReviews
    onSuccess?: () => void
}

export default async function CommentCart({
    className,
    review,
    onSuccess,
}: ICommentCart) {
    const locale = (await getLocale()) as Locale
    const t = await getTranslations()

    return (
        <div className={cn('flex gap-4 max-md:flex-col md:gap-16', className)}>
            <div className="w-full space-y-5 md:max-w-60">
                {/* user */}
                <div className="flex items-center gap-2.5">
                    <Avatar
                        src=""
                        alt=""
                        size="sm"
                        fallback={<User size={20} />}
                        className="[&_>span]:border"
                    />
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-grayscale-950">
                            {review?.user
                                ? review?.user?.firstName +
                                  ' ' +
                                  review?.user?.lastName
                                : t('guest-user')}
                        </span>
                        <span className="text-xs text-grayscale-700">
                            {formatDate(review?.createdAt ?? '', locale, {
                                format: 'yyyy/MMMM/dd',
                                timeZone: 'Asia/Kabul',
                            })}
                        </span>
                    </div>
                </div>

                {/* product */}
                <div className="flex items-start gap-2">
                    <Image
                        src={review?.product?.galleries?.[0]?.file?.link ?? ''}
                        alt=""
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-xl bg-grayscale-50"
                        unoptimized
                    />

                    <div className="relative w-full space-y-2">
                        <h3 className="line-clamp-3 font-yakanEnNum text-sm font-semibold text-grayscale-950">
                            {review?.product?.name}
                        </h3>

                        {/* show fieldsValue */}
                        <ShowItemProperties
                            fieldsValue={
                                review?.productInstance?.fieldsValue ?? []
                            }
                        />
                    </div>
                </div>
            </div>
            <div className="flex-1 space-y-5">
                <ReviewCount rate={Number(review?.rating)} sizeStar={20} />

                <div className="space-y-3">
                    <strong className="text-base font-semibold text-grayscale-950">
                        {review?.title}
                    </strong>

                    <MoreLessContent content={review?.content} />
                </div>
                <div className="flex items-center gap-6">
                    <span className="text-sm font-normal text-grayscale-700">
                        {t('is-useful')}
                    </span>
                    <LikeDislike
                        likeCount={review?.likeCount ?? 0}
                        dislikeCount={review?.dislikeCount ?? 0}
                        reviewId={review?.id ?? ''}
                        userReaction={review?.userReaction ?? null}
                        onSuccess={onSuccess}
                    />
                </div>
            </div>
        </div>
    )
}
