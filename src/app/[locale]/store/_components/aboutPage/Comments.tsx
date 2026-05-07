import { getTranslations } from 'next-intl/server'
import { IReviews } from '../../_api'
import CommentCart from './CommentCart'
import EmptyImage from '../../_assets/empty-comment.svg'
import Image from 'next/image'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { EnumFilterNames, filtersApi } from '@/queries/fitlers'
import { Sort } from 'iconsax-react'
import SortComment from './Sort'

interface IComments {
    data?: IReviews[]
    total?: number
}

export default async function Comments({ data, total }: IComments) {
    const t = await getTranslations()

    return (
        <>
            <div className="flex items-center justify-between">
                <div className="text-lx font-bold text-grayscale-950">
                    <span>{t('comment-list')}</span>{' '}
                    {Number(total) > 0 && `(${total})`}
                </div>

                <SortComment />
            </div>
            <div className="space-y-6">
                {/* List */}
                {data?.length ? (
                    data?.map((review, index: number) => (
                        <CommentCart
                            key={`shop-comment-${index}`}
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
