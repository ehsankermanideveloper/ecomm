'use client'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import Price from '@/components/prices/price'
import { Button } from '@/components/ui/button'
import useUrl from '@/hooks/useUrl'
import { getProductBySlug } from '@/queries/product/useProductData'
import addReview, { CreateReviewProps } from '@/queries/reviews/addReview'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { CheckBox, InputPoints, TextArea, UploadImage } from '../../form'
import Rating from '../../rating'
import { Messages2 } from 'iconsax-react'
import { Separator } from '@/components/ui/separator'
import ProductPreview from './ProductPreview'

type Props = {
    slug: string
    onClose?: () => void
}

export default function ModalWriteReview({ onClose = () => {}, slug }: Props) {
    const { data } = useQuery({
        queryKey: [slug],
        // refetchOnMount: false,
        queryFn: async () => await getProductBySlug(slug as string),
    })
    const suggestedInstance = data?.result?.suggestedProductInstances?.[0]
    const product = data?.result?.product

    const t = useTranslations()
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
            productInstanceId: suggestedInstance?.id,
            tags: [],
        },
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
        if (suggestedInstance?.id)
            addReviewMutation.mutate({
                ...data,
                productInstanceId: suggestedInstance?.id,
            })
        else toast.error('Can Not Find Product Id!!!')
    }

    return (
        <form className="relative overflow-hidden">
            <div className="flex flex-col gap-5 overflow-y-auto">
                <div className="flex flex-col gap-3 px-6">
                    <div className="flex w-fit items-center justify-center rounded-full bg-primary-50 p-2">
                        <div className="rounded-full bg-primary-100 p-2 text-primary-600">
                            <Messages2 />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <p className="text-lg font-semibold text-grayscale-950">
                            {t('writeAReview')}
                        </p>
                        <p className="text-sm text-grayscale-700">
                            {t('add-review-description')}
                        </p>
                    </div>
                </div>

                <Separator />

                <div className="flex flex-col gap-4 px-6">
                    {!!product && (
                        <ProductPreview product={suggestedInstance} />
                    )}

                    <div className="flex flex-col gap-3">
                        <span className="text-sm text-grayscale-950">
                            {t('rate-it')}
                        </span>

                        <div className="flex items-center gap-6">
                            <Rating
                                {...register('rating', {
                                    required: {
                                        message: t('Please select rate'),
                                        value: true,
                                    },
                                })}
                                className="gap-5"
                                setCount={(e) =>
                                    setValue('rating', e as number)
                                }
                                count={watch('rating')}
                                error={errors?.rating?.message}
                            />
                            <span className="text-sm text-grayscale-600">
                                {watch('rating') || 0} {t('star')}
                            </span>
                        </div>
                    </div>
                </div>

                {/* <div className="h-[80vh] lg:pb-20">
                    <div className="flex gap-3 border-b border-[#DDDDDD] p-4">
                        <div className="aspect-square w-40 overflow-hidden rounded-2xl">
                            <Image
                                alt=""
                                width={100}
                                priority={false}
                                height={100}
                                src={
                                    suggestedInstance?.gallery?.[0]?.file
                                        ?.link || ''
                                }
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

                        <div className="z-10 mt-5 flex flex-col gap-4">
                            <InputWithActionButton
                                {...register('title')}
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
                </div> */}

                {/* <div className="absolute bottom-0 z-30 flex w-full items-start gap-4 bg-white p-4 shadow-lg-medium">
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
                </div> */}
            </div>
        </form>
    )
}
