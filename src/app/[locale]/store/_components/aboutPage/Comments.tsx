import { getTranslations } from 'next-intl/server'
import { IReviews } from '../../_api'
import CommentCart from './CommentCart'

interface IComments {
    data?: IReviews[]
    total?: number
}

export default async function Comments({ data, total }: IComments) {
    const t = await getTranslations()
    return (
        <>
            <div className="text-lx font-bold text-grayscale-950">
                <span>{t('comment-list')}</span> ({total})
            </div>
            <div className="space-y-6">
                {/* List */}
                {data?.map((review, index: number) => (
                    <CommentCart
                        key={`shop-comment-${index}`}
                        className="border-b pb-6 last:border-none"
                        review={review}
                    />
                ))}
            </div>
        </>
    )
}
