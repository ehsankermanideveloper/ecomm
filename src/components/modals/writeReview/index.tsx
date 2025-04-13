'use client'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import Price from '@/components/prices/price'
import { Button } from '@/components/ui/button'
import useUrl from '@/hooks/useUrl'
import useProductData from '@/queries/product/useProductData'
import addReview, { CreateReviewProps } from '@/queries/reviews/addReview'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { CheckBox, InputPoints, TextArea, UploadImage } from '../../form'
import Rating from '../../rating'
import { toast } from 'react-toastify'

type Props = {
    productInstanceId: string
    productId?: {
        productId: string
        slug: string
    }
    onClose?: () => void
}

export default function ModalWriteReview({
    productId,
    productInstanceId,
    onClose = () => {},
}: Props) {
    const t = useTranslations()
    const searchParams = useSearchParams()
    const field = searchParams.get('attributes[0][f]') || ''
    const value = searchParams.get('attributes[0][v]') || ''
    const {
        register,
        watch,
        setValue,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateReviewProps>({
        defaultValues: {
            isAnonymous: false,
            gallery: [],
            negativePoints: [],
            positivePoints: [],
            productInstanceId,
            tags: [],
        },
    })
    const { suggestedInstance, product } = useProductData({
        field,
        value,
        productId,
    })

    const url = useUrl()
    const queryClient = useQueryClient()

    const addReviewMutation = useMutation({
        mutationKey: ['add-review'],
        mutationFn: addReview,
        onSuccess: (res) => {
            if (res.success) {
                toast.success(res?.snackbar?.message)
                queryClient.invalidateQueries({ queryKey: ['get-reviews'] })
                if (typeof window !== undefined)
                    window.history.pushState(null, '', url)
            } else {
                toast.error(res?.snackbar?.message)
            }

            if (onClose) onClose()
        },
    })

    const submitForm = (data: CreateReviewProps) => {
        addReviewMutation.mutate(data)
    }

    return (
        <>
            <form className="relative h-dvh lg:h-full">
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

                        <div className="mt-5 flex flex-col gap-4">
                            <InputWithActionButton
                                {...register('title', {
                                    required: {
                                        message: t(
                                            'Please write a title for your review'
                                        ),
                                        value: true,
                                    },
                                })}
                                required
                                label={t('comment-title')}
                                error={errors?.title?.message}
                                name="title"
                                value={watch('title')}
                            />

                            <InputPoints
                                label={t('positive-points')}
                                onChange={(e) => setValue('positivePoints', e)}
                            />
                            <InputPoints
                                label={t('negative-points')}
                                onChange={(e) => setValue('negativePoints', e)}
                            />
                            <TextArea
                                {...register('content', {
                                    required: {
                                        message: t(
                                            'Please write the content for your review'
                                        ),
                                        value: true,
                                    },
                                })}
                                required
                                label={t('comment-text')}
                                placeholder={t('description-placeholder')}
                                name="content"
                                value={watch('content')}
                                onChange={(e) =>
                                    setValue('content', e.currentTarget.value)
                                }
                                error={errors?.content?.message}
                            />
                            <UploadImage
                                label={t('upload-title-1')}
                                filesID={(e) =>
                                    setValue(
                                        'gallery',
                                        e?.map((item) => {
                                            return { fileId: item?.id }
                                        })
                                    )
                                }
                            />

                            <div className="flex items-center justify-between">
                                <span className="text-xl font-medium">
                                    {t('rate-it')}
                                    <span className="text-error-600">*</span>
                                </span>

                                <Rating
                                    {...register('rating', {
                                        required: {
                                            message: t('Please select rate'),
                                            value: true,
                                        },
                                    })}
                                    setCount={(e) =>
                                        setValue('rating', e as number)
                                    }
                                    count={watch('rating')}
                                    error={errors?.rating?.message}
                                />
                            </div>

                            <CheckBox
                                label={t('review-anonymously')}
                                name="isAnonymous"
                                onChange={(e) =>
                                    setValue(
                                        'isAnonymous',
                                        e.currentTarget.checked
                                    )
                                }
                                checked={watch('isAnonymous')}
                                setChecked={(e) =>
                                    setValue('isAnonymous', e as boolean)
                                }
                            />
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-0 z-30 flex w-full items-start gap-4 bg-white p-4 shadow-lg-medium">
                    <Button type="button" variant="outline" onClick={onClose}>
                        {t('cancel')}
                    </Button>
                    <Button
                        loading={addReviewMutation.isPending}
                        type="button"
                        onClick={handleSubmit(submitForm)}
                    >
                        {t('review-register')}
                    </Button>
                </div>
            </form>
        </>
    )
}
