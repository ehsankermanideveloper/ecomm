'use client'
import { Link } from '@/navigation'
import { ReviewsResultType } from '@/queries/reviews/useReviews'
import { InfoCircle, More } from 'iconsax-react'
import ButtonLikeReview from '../../buttons/like-review'
import Star from '../../icons/star'
import Image from '../../image'
import ReadMore from '../../readMore'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import ShowAllDialog from '@/components/product/pages/productPage/components/productGallery/ShowAllDialog'

export default function CardProductReview(
    props: ReviewsResultType & { className?: string }
) {
    const t = useTranslations()
    const {
        className,
        id,
        title,
        content,
        rating,
        negativePoints,
        positivePoints,
        tags,
        isVerifiedPurchase,
        user,
        galleries,
        reply,
    } = props

    return (
        <div
            className={cn(
                'shadow-[0px 4px 40px 0px #0000001A] relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-[#CDCFD2] bg-white p-5 shadow',
                className
            )}
        >
            {
                /* option button */
                false && (
                    <button
                        type="button"
                        className="absolute end-4 top-5"
                        title="More options"
                    >
                        <More
                            size="1.5rem"
                            variant="Outline"
                            className="rotate-90"
                        />
                    </button>
                )
            }

            <div className="flex items-center gap-3">
                <div className="flex">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                            key={`review-rate-${index}`}
                            color={index < Number(rating) ? '#000' : '#CDCFD2'}
                        />
                    ))}
                </div>
                {isVerifiedPurchase && (
                    <div className="flex items-center gap-1">
                        <span className="text-xs font-semibold text-[#34A853]">
                            {t('verifiedPurchase')}
                        </span>
                        <InfoCircle
                            size="1rem"
                            color="#000"
                            variant="Outline"
                        />
                    </div>
                )}
            </div>

            {/* {title && <h4 className="font-semibold text-black">{title}</h4>} */}

            <p className="text-xs text-[#595D62]">{content}</p>
            
            <ShowAllDialog
                galleries={galleries?.map((image) => image?.file) ?? []}
                onOpenChange={() => {}}
                open
                productName={title ?? ''}
            />

            {galleries &&
                galleries?.map((image) => (
                    <div
                        key={image.id}
                        className="h-20 w-[5.3125rem] overflow-hidden rounded-lg border border-[#CDCFD2]"
                    >
                         <Image
                   loading="lazy"
                            width={300}
                            height={300}
                            src={image?.file?.link}
                            priority={false}
                            alt=""
                            className="h-full w-full"
                        />
                    </div>
                ))}

            <p className="text-xs font-semibold text-[#A0A0A0]">
                {user?.firstName}
            </p>

            {false && (
                <div className="flex flex-col gap-2 border-s-2 border-[#CDCFD2] px-2 text-xs text-[#595D62]">
                    <Link
                        // @ts-expect-error
                        href={'#'}
                        className="underline underline-offset-2"
                    >
                        Jessica Simpson
                    </Link>
                    <ReadMore
                        text={reply?.description}
                        amountOfWords={21}
                        id={`review-username-${reply?.name}`}
                    />
                </div>
            )}

            {false && (
                <div className="flex items-center">
                    <ButtonLikeReview mode="like" />
                    <ButtonLikeReview mode="dislike" />
                </div>
            )}
        </div>
    )
}
