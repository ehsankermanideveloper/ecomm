import { IReviews } from '../../_api'
import CommentCart from './CommentCart'

interface IComments {
    data?: IReviews[]
}

export default async function Comments({ data }: IComments) {
    if (data) console.log({ data })
    return (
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
    )
}
