'use client'
import {
    CheckBox,
    Input,
    InputPoints,
    TextArea,
    UploadImage,
} from '@/components/form'
import { FileType } from '@/components/form/uploadImage/type'
import Image from '@/components/image'
import Price from '@/components/prices/price'
import Rating from '@/components/rating'
import { useRouter } from '@/navigation'
import useProductData from '@/queries/product/useProductData'
import getReviewFetch from '@/queries/reviews/getReviewFetch'
import useReviewUpdate from '@/queries/reviews/useReviewUpdate'
import { UserReviewsResultType } from '@/queries/reviews/useUserReviews'
import useGetProduct from '@/queries/useGetProduct'
import { useQueryClient } from '@tanstack/react-query'
import { Loader } from 'lucide-react'
import { FormEvent, useEffect, useState } from 'react'
import { toast } from 'react-toastify'

export default function UpdateReview({
    handleClose,
    ...review
}: UserReviewsResultType & { handleClose: () => void }) {
    const router = useRouter()
    const [positivePoints, setPositivePoints] = useState<string[]>([])
    const [negativePoints, setNegativePoints] = useState<string[]>([])
    const [filesID, setFilesID] = useState<FileType[]>(undefined)
    const [isAnonymous, setIsAnonymous] = useState<boolean>(false)
    const [title, setTitle] = useState<string>('')
    const [content, setContent] = useState<string>('')
    const [rating, setRating] = useState(0)

    const [error, setError] = useState<string>()

    const queryClient = useQueryClient()

    const { mutateAsync, isPending } = useReviewUpdate()

    useEffect(() => {
        if (review?.id) {
            getReviewFetch(review?.id).then((res) => {
                if (res?.success) {
                    setPositivePoints(res?.result?.positivePoints)
                    setNegativePoints(res?.result?.negativePoints)
                    setIsAnonymous(res?.result?.isVerifiedPurchase)
                    setTitle(res?.result?.title)
                    setContent(res?.result?.content)
                    setRating(Number(res?.result?.rating))
                }
            })
        }
    }, [review?.id])
    const submitForm = (e: FormEvent) => {
        e.preventDefault()

        if (!title) {
            setError('Please write a title for your review.')
            return
        }

        if (!content) {
            setError('Please write the content for your review.')
            return
        }

        setError('')

        mutateAsync(
            {
                reviewId: review?.id,
                content,
                isAnonymous,
                negativePoints,
                positivePoints,
                rating,
                title,
            },
            {
                onSuccess: async (res) => {
                    if (res.success) {
                        await queryClient.refetchQueries({
                            queryKey: ['user-reviews'],
                        })

                        await toast.success(res?.snackbar?.message)
                        handleClose()
                    } else toast.error(res?.snackbar?.message)
                },
                onError: (err) => {
                    toast.error('Something went wrong!')
                },
            }
        )
    }

    return (
        <form onSubmit={submitForm} className="relative h-dvh lg:h-full">
            <div className="border-border-primary px-4 py-4 lg:border-b lg:py-2">
                <p className="text-center text-2xl font-bold text-[#212121] lg:text-start">
                    Write a review
                </p>
            </div>

            <div className="h-[80vh] overflow-y-auto lg:pb-20">
                <div className="flex gap-3 border-b border-[#DDDDDD] p-4">
                    <div className="aspect-square w-40 overflow-hidden rounded-2xl">
                        <Image
                            alt=""
                            width={100}
                            height={100}
                            src={review?.product?.galleries?.[0]?.file?.link}
                            className="w-full"
                        />
                    </div>

                    <div className="flex flex-col">
                        <p className="mb-3 text-xl font-semibold text-black">
                            {review?.productInstance?.title}
                        </p>

                        {/* <Price
                            currency="$"
                            // discount={35}
                            price={String('')}
                            className="text-xl"
                        /> */}
                    </div>
                </div>

                <div className="px-4 py-5">
                    <p className="font-xl text-xl font-semibold text-black">
                        Describe your point of view
                    </p>

                    {error && <p className="text-error-600">{error}</p>}

                    <div className="mt-5 flex flex-col gap-4">
                        <Input
                            label="Comment Title"
                            name="title"
                            value={title}
                            onChange={(e) => setTitle(e.currentTarget.value)}
                        />

                        <InputPoints
                            label="Positive Points"
                            data={setPositivePoints}
                        />
                        <InputPoints
                            label="Negative Points"
                            data={setNegativePoints}
                        />
                        <TextArea
                            label="Comment text"
                            placeholder="Enter a description..."
                            name="content"
                            value={content}
                            onChange={(e) => setContent(e.currentTarget.value)}
                        />
                        {/* <div>
                            <UploadImage
                                label="Upload image (Optional)"
                                filesID={setFilesID}
                            />

                            {!filesID &&
                                review?.galleries?.map((item) => (
                                    <img
                                        src={item?.file?.link}
                                        className="aspect-auto w-20 rounded-xl"
                                        alt=""
                                    />
                                ))}
                        </div> */}

                        <div className="flex items-center justify-between">
                            <span className="text-xl font-medium">
                                Rate it!
                            </span>
                            <Rating setCount={setRating} count={rating} />
                        </div>

                        <CheckBox
                            label="Post a comment anonymously"
                            name="isAnonymous"
                            setChecked={setIsAnonymous}
                            checked={isAnonymous}
                        />
                    </div>
                </div>
            </div>
            <div className="absolute bottom-0 z-30 w-full bg-white p-4 shadow-lg-medium">
                <button
                    type="submit"
                    className={`flex h-12 w-full items-center justify-center rounded-xl bg-primary-600 font-semibold text-white ${title?.length > 3 ? '' : 'opacity-30'}`}
                    disabled={title?.length < 3}
                >
                    {isPending ? <Loader /> : 'Register a comment'}
                </button>
            </div>
        </form>
    )
}
