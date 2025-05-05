'use client'

import Image from '@/components/image'
import Modal2 from '@/components/modals/modal2'
import ModalWriteReview from '@/components/modals/writeReview'
import { Messages2 } from 'iconsax-react'
import React, { useState } from 'react'
import Rating from '@/components/rating'
import { ProductWaiting } from '@/queries/reviews/useReviewWaiting'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { format } from 'date-fns'

type Props = {
    product: ProductWaiting
    className?: string
    refetch?: () => void
}

export default function ReviewWaitingCard({
    product,
    className,
    refetch = () => {},
}: Props) {
    const t = useTranslations()

    return (
        <div
            className={cn(
                'flex gap-5 rounded-3xl border border-grayscale-100 p-4',
                className
            )}
        >
            <div>
                <Image
                    src={product?.product?.galleries?.[0]?.file?.link}
                    priority={false}
                    alt=""
                    className="aspect-auto h-40 w-40"
                    width={160}
                    height={220}
                />
            </div>
            <div className="flex flex-1 flex-col gap-3">
                <div className="flex w-full flex-col gap-6">
                    <p className="text-xl text-grayscale-950">
                        {product?.productInstance?.title}
                    </p>

                    <div className="flex justify-between text-xs text-grayscale-500">
                        <p className="flex items-center gap-2">
                            {t('store')}:
                            <span className="capitalize text-warning-500 underline-offset-2">
                                {product?.productInstance?.store?.name}
                            </span>
                        </p>
                        <p className="flex items-center gap-2">
                            {t('date')}:
                            <span
                                className="capitalize text-grayscale-950"
                                dir="ltr"
                            >
                                {product?.createdAt &&
                                    format(product.createdAt, 'dd MMM yyyy')}
                            </span>
                        </p>
                    </div>
                </div>

                <hr />

                <div className="flex flex-col gap-2">
                    {/* <div className="flex items-center justify-between">
                        Rate it!
                        <Rating
                            setCount={setRating}
                            count={rating ?? 0}
                            range={5}
                            size="1.5rem"
                        />
                    </div> */}
                    <Modal2
                        modalName=""
                        trigger={
                            <button className="flex items-center justify-center gap-2 rounded-xl border border-primary-600 py-2 text-primary-600 md:w-80 lg:w-full">
                                <Messages2 /> {t('write-reviews')}
                            </button>
                        }
                        component={(props) => (
                            <ModalWriteReview
                                productId={{
                                    productId: product?.product?.id,
                                    slug: product?.productInstance?.slug,
                                }}
                                onClose={() => {
                                    refetch()
                                    props.handleClose()
                                }}
                                productInstanceId={product?.productInstance?.id}
                            />
                        )}
                        className="max-w-2xl p-0 lg:h-[90vh]"
                    />
                </div>
            </div>
        </div>
    )
}
