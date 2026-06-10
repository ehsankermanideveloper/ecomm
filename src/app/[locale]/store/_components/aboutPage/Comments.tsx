import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import { IReviews } from '../../_api'
import EmptyImage from '../../_assets/empty-comment.svg'
import { Response } from '@/queries/types'
import CommentCart from './CommentCart'
import SortComment from './Sort'

interface IComments {
    reviews?: Response<IReviews[]>
}

export default async function Comments({ reviews }: IComments) {
    const t = await getTranslations()
    const result = reviews?.result ?? []
    const isComments = result.length > 0

    return (
        <>
            <div className="flex items-center justify-between">
                <div className="text-lx font-bold text-grayscale-950">
                    <span>{t('comment-list')}</span> ({result.length})
                </div>

                {isComments && <SortComment />}
            </div>
            <div className="space-y-6">
                {isComments ? (
                    result.map((review) => (
                        <CommentCart
                            key={review.id}
                            className="border-b pb-6 last:border-none"
                            review={review}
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
