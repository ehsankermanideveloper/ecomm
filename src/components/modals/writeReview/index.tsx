'use client'
import Price from '@/components/prices/price'
import useUrl from '@/hooks/useUrl'
import useProductData from '@/queries/product/useProductData'
import addReview from '@/queries/reviews/addReview'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Loader } from 'lucide-react'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { FormEvent, useState } from 'react'
import { CheckBox, Input, InputPoints, TextArea, UploadImage } from '../../form'
import { FileType } from '../../form/uploadImage/type'
import Rating from '../../rating'
import { useTranslations } from 'next-intl'

type Props = {
    productInstanceId?: string
}

export default function ModalWriteReview({ productInstanceId }: Props) {
    const t = useTranslations()
    const searchParams = useSearchParams()
    const field = searchParams.get('attributes[0][f]') || ''
    const value = searchParams.get('attributes[0][v]') || ''
    const { suggestedInstance, product } = useProductData({
        field,
        value,
    })

    const url = useUrl()

    const [positivePoints, setPositivePoints] = useState<string[]>([])
    const [negativePoints, setNegativePoints] = useState<string[]>([])
    const [filesID, setFilesID] = useState<FileType[]>([])
    const [isAnonymous, setIsAnonymous] = useState<boolean>(false)
    const [title, setTitle] = useState<string>('')
    const [content, setContent] = useState<string>('')
    const [rating, setRating] = useState(0)

    const [error, setError] = useState<string>()

    const queryClient = useQueryClient()

    const addReviewMutation = useMutation({
        mutationKey: ['add-review'],
        mutationFn: addReview,
        onSuccess: (res) => {
            if (res.success) {
                queryClient.invalidateQueries({ queryKey: ['get-reviews'] })
                if (typeof window !== undefined)
                    window.history.pushState(null, '', url)
            } else console.log(res)
        },
    })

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
        if (filesID?.length > 5 && productInstanceId)
            addReviewMutation.mutate({
                title,
                content,
                rating,
                positivePoints,
                negativePoints,
                tags: [],
                isAnonymous,
                gallery: filesID?.map((file) => ({ fileId: file?.id })),
                productInstanceId,
            })
    }

    return (
        <>
            <form onSubmit={submitForm} className="relative h-dvh lg:h-full">
                <div className="border-border-primary px-4 py-4 lg:border-b lg:py-2">
                    <p className="text-center text-2xl font-bold text-[#212121] lg:text-start">
                        {t('writeAReview')}
                    </p>
                </div>

                <div className="h-[80vh] overflow-y-auto lg:pb-20">
                    <div className="flex gap-3 border-b border-[#DDDDDD] p-4">
                        <div className="aspect-square w-40 overflow-hidden rounded-2xl">
                            <Image
                                alt=""
                                width={100}
                                        priority={false}
                                        height={100}
                                src={product?.galleries?.[0]?.file?.link || ''}
                                className="w-full"
                            />
                        </div>

                        <div className="flex flex-col">
                            <p className="mb-3 text-xl font-semibold text-black">
                                {suggestedInstance?.title}
                            </p>

                            <Price
                                formattedPrice={
                                    suggestedInstance?.formattedPrice
                                }
                                className="text-xl"
                            />
                        </div>
                    </div>

                    <div className="px-4 py-5">
                        <p className="font-xl text-xl font-semibold text-black">
                            {t('review-title')}
                        </p>

                        {error && <p className="text-error-600">{error}</p>}

                        <div className="mt-5 flex flex-col gap-4">
                            <Input
                                label={t('comment-title')}
                                name="title"
                                value={title}
                                onChange={(e) =>
                                    setTitle(e.currentTarget.value)
                                }
                            />

                            <InputPoints
                                label={t('positive-points')}
                                data={setPositivePoints}
                            />
                            <InputPoints
                                label={t('negative-points')}
                                data={setNegativePoints}
                            />
                            <TextArea
                                label={t('comment-text')}
                                placeholder={t('description-placeholder')}
                                name="content"
                                value={content}
                                onChange={(e) =>
                                    setContent(e.currentTarget.value)
                                }
                            />
                            <UploadImage
                                label={t('upload-title-1')}
                                filesID={setFilesID}
                            />

                            <div className="flex items-center justify-between">
                                <span className="text-xl font-medium">
                                    {t('rate-it')}
                                </span>
                                <Rating setCount={setRating} count={rating} />
                            </div>

                            <CheckBox
                                label={t('review-anonymously')}
                                name="isAnonymous"
                                onChange={(e) =>
                                    setIsAnonymous(e.currentTarget.checked)
                                }
                                checked={isAnonymous}
                                setChecked={setIsAnonymous}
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
                        {addReviewMutation.isPending ? (
                            <Loader />
                        ) : (
                            t('review-register')
                        )}
                    </button>
                </div>
            </form>
        </>
    )
}
