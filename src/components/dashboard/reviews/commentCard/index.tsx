'use client'

import Image from '@/components/image'
import { UserReviewsResultType } from '@/queries/reviews/useUserReviews'
import { format } from 'date-fns'
import { Clock, TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import ReviewOptionButton from '../optionButton'
import { useEffect } from 'react'
import ShowDateAndTime from '@/components/ShowDateAndTime'

export default function ReviewCommentCard({
    id,
    product,
    productInstance,
    title,
    content,
    status,
    positivePoints,
    negativePoints,
    createdAt,
}: UserReviewsResultType) {
    const t = useTranslations()

    return (
        <div className="relative flex flex-col gap-5 p-4">
            <ReviewOptionButton
                {...{
                    id,
                    product,
                    productInstance,
                    title,
                    content,
                    status,
                    positivePoints,
                    negativePoints,
                    createdAt,
                }}
                className="absolute end-0"
            />

            <div className="flex gap-5">
                <div>
                     <Image
                   loading="lazy"
                        src={
                            (product?.galleries?.[0]?.file?.link as string) ||
                            ''
                        }
                        alt=""
                        className="aspect-auto w-40"
                        priority={false}
                        width={160}
                        height={220}
                    />
                </div>
                <div className="flex flex-1 flex-col gap-5">
                    <p className="text-xl text-grayscale-950 font-yakanEnNum">
                        {`${product?.name}  ${t('code')} ${product?.code}`}
                    </p>

                    {status === 0 && (
                        <div className="flex h-7 w-28 items-center justify-center gap-1 rounded-lg bg-grayscale-100 text-xs font-bold text-grayscale-400">
                            <Clock size={16} /> {t('checking-in')}
                        </div>
                    )}

                    {status === 1 && (
                        <div className="flex h-7 w-28 items-center justify-center gap-1 rounded-lg bg-success-500 text-xs font-bold text-white">
                            <TickCircle size={16} /> {t('confirmed')}
                        </div>
                    )}
                </div>
            </div>

            <div className="flex flex-col gap-3">
                <p className="text-2xl font-medium text-base-black">{title}</p>

                <p className="text-xl font-medium text-grayscale-600">
                    {content}
                </p>

                <ul className="list-inside list-['+'] marker:text-success-600">
                    {positivePoints?.map((item, index) => (
                        <li key={`positive-item-${index}`}>
                            <span className="ps-2">{item}</span>
                        </li>
                    ))}
                </ul>

                <ul className="list-inside list-['-'] marker:text-error-600">
                    {negativePoints?.map((item, index) => (
                        <li key={`positive-item-${index}`}>
                            <span className="ps-2">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <ShowDateAndTime
                date={createdAt}
                showDate
                className="text-sm text-grayscale-300"
            />
        </div>
    )
}
