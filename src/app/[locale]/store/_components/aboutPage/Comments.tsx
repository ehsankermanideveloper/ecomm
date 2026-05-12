'use client'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { storeReviews } from '../../_api'
import EmptyImage from '../../_assets/empty-comment.svg'
import CommentCart from './CommentCart'
import SortComment from './Sort'

interface IComments {
    storeSlug?: string
    total?: number
}

export default function Comments({ storeSlug, total }: IComments) {
    const t = useTranslations()
    const sort = useSearchParams()?.get('sort') as string

    const { data, refetch } = useQuery({
        queryKey: ['store-reviews', storeSlug, sort],
        queryFn: async () => await storeReviews({ storeSlug, sort }),
        enabled: !!storeSlug,
        placeholderData: keepPreviousData,
    })

    const isComments = Number(data?.result?.length) > 0

    return (
        <>
            <div className="flex items-center justify-between">
                <div className="text-lx font-bold text-grayscale-950">
                    <span>{t('comment-list')}</span>{' '}
                    {isComments && `(${data?.result?.length})`}
                </div>

                {isComments && <SortComment />}
            </div>
            <div className="space-y-6">
                {/* List */}
                {isComments ? (
                    data?.result?.map((review, index: number) => (
                        <CommentCart
                            key={`shop-comment-${index}`}
                            className="border-b pb-6 last:border-none"
                            review={review}
                            onSuccess={refetch}
                        />
                    ))
                ) : (
                    <div className="flex h-96 items-center justify-center md:h-[614px]">
                        <div className="flex max-w-lg flex-col items-center gap-3">
                            <Image
                                src={EmptyImage}
                                alt={t('no-comments')}
                                width={250}
                                height={200}
                                unoptimized
                            />
                            <p className="text-center text-2xl font-semibold text-grayscale-950">
                                {t('no-comment-product')}
                            </p>
                            <p className="text-sm text-grayscale-700">
                                {t('no-comment-description')}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}
