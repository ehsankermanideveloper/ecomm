'use client'

import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import type { SuggestedInstanceProps } from '@/components/product/type'
import { Button } from '@/components/ui/button'
import useUrl from '@/hooks/useUrl'
import type { Locale } from '@/i18n/routing'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { getProductData } from '@/queries/product/getProductData'
import addReview, { CreateReviewProps } from '@/queries/reviews/addReview'
import useReviewUpdate from '@/queries/reviews/useReviewUpdate'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Messages2 } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { CheckBox, TextArea, UploadImage } from '../../form'
import Rating from '../../rating'
import ProductPreview from './ProductPreview'

export type ModalWriteReviewInitialProduct = {
    productInstanceId: string
    productId?: string
    preview?: Partial<SuggestedInstanceProps>
}

export type ReviewTargetType = 'product' | 'orderItem'
export type ReviewModalMode = 'create' | 'edit'

export type ModalWriteReviewInitialReview = {
    reviewId?: string
    title?: string | null
    content?: string
    rating?: number
    positivePoints?: string[]
    negativePoints?: string[]
    tags?: string[]
    isAnonymous?: boolean
    /** تصاویر قبلاً ثبت‌شدهٔ نظر (فقط نمایش در حالت ویرایش) */
    existingGallery?: Array<{ id: string; link: string }>
}

type Props = {
    slug: string
    onClose?: () => void
    initialProductData?: ModalWriteReviewInitialProduct
    reviewTarget?: ReviewTargetType
    orderItemId?: string
    maxImages?: number
    mode?: ReviewModalMode
    initialReviewData?: ModalWriteReviewInitialReview
    showAffectPrice?: boolean
    isDesktop?: boolean
}

export default function ModalWriteReview({
    onClose = () => {},
    slug,
    initialProductData,
    reviewTarget = 'product',
    maxImages,
    orderItemId,
    mode = 'create',
    initialReviewData,
    showAffectPrice = true,
    isDesktop: isDesktopProp,
}: Props) {
    const locale = useLocale() as Locale
    const { isDesktop: isDesktopHook } = useResponsive()
    const isDesktop = isDesktopProp ?? isDesktopHook
    const t = useTranslations()
    const url = useUrl()
    const queryClient = useQueryClient()
    const updateReviewMutation = useReviewUpdate()

    const { data } = useQuery({
        queryKey: ['product-by-slug', slug],
        queryFn: () => getProductData({ slug, locale }),
        enabled: !initialProductData,
    })

    const suggestedInstance: SuggestedInstanceProps | undefined =
        initialProductData != null
            ? ({
                  id: initialProductData.productInstanceId,
                  ...initialProductData.preview,
              } as SuggestedInstanceProps)
            : data?.result?.suggestedProductInstances?.[0]

    const productId = initialProductData?.productId ?? data?.result?.product?.id

    const {
        register,
        watch,
        setValue,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<CreateReviewProps>({
        defaultValues: {
            title: '',
            content: '',
            rating: 0,
            isAnonymous: false,
            gallery: [],
            negativePoints: [],
            positivePoints: [],
            tags: [],
        },
    })

    const existingGalleryJson = JSON.stringify(
        initialReviewData?.existingGallery ?? []
    )

    const initialGalleryFileIds = useMemo((): { fileId: string }[] => {
        if (mode !== 'edit' || existingGalleryJson === '[]') return []
        try {
            const items = JSON.parse(existingGalleryJson) as Array<{
                id: string
                link: string
            }>
            return items.map((g) => ({ fileId: g.id }))
        } catch {
            return []
        }
    }, [mode, existingGalleryJson])

    useEffect(() => {
        reset({
            title: initialReviewData?.title ?? '',
            content: initialReviewData?.content ?? '',
            rating: initialReviewData?.rating ?? 0,
            isAnonymous: initialReviewData?.isAnonymous ?? false,
            gallery: initialGalleryFileIds,
            negativePoints: initialReviewData?.negativePoints ?? [],
            positivePoints: initialReviewData?.positivePoints ?? [],
            tags: initialReviewData?.tags ?? [],
            productId: undefined,
            orderItemId: undefined,
        })
    }, [initialReviewData, initialGalleryFileIds, mode, reset])

    const addReviewMutation = useMutation({
        mutationKey: ['add-review'],
        mutationFn: addReview,
        onSuccess: (res) => {
            if (res.success) {
                toast.success(res?.snackbar?.message)
                queryClient.invalidateQueries({ queryKey: ['get-reviews'] })
                if (typeof window !== 'undefined') {
                    window.history.pushState(null, '', url)
                }
            } else {
                toast.error(res?.snackbar?.message)
            }
            onClose()
        },
    })

    const submitForm = (formData: CreateReviewProps) => {
        if (mode === 'edit') {
            if (!initialReviewData?.reviewId) {
                toast.error(t('message-wrong'))
                return
            }

            updateReviewMutation.mutate(
                {
                    reviewId: initialReviewData.reviewId,
                    title: formData.title,
                    content: formData.content,
                    rating: formData.rating,
                    positivePoints: formData.positivePoints,
                    negativePoints: formData.negativePoints,
                    tags: formData.tags,
                    isAnonymous: formData.isAnonymous,
                },
                {
                    onSuccess: (res) => {
                        if (res.success) {
                            toast.success(res?.snackbar?.message)
                            queryClient.invalidateQueries({
                                queryKey: ['user-reviews'],
                            })
                            queryClient.invalidateQueries({
                                queryKey: ['get-reviews'],
                            })
                        } else {
                            toast.error(res?.snackbar?.message)
                        }
                        onClose()
                    },
                    onError: () => {
                        toast.error(t('message-wrong'))
                    },
                }
            )
            return
        }

        if (reviewTarget === 'orderItem') {
            if (!orderItemId) {
                toast.error(t('message-wrong'))
                return
            }
            addReviewMutation.mutate({
                ...formData,
                orderItemId,
                productId: undefined,
            })
            return
        }

        if (!productId) {
            toast.error(t('message-wrong'))
            return
        }
        addReviewMutation.mutate({
            ...formData,
            productId,
            orderItemId: undefined,
        })
    }

    return (
        <div
            className={cn(
                'relative w-full overflow-y-auto py-4 lg:h-full',
                !isDesktop && 'flex h-full flex-col'
            )}
        >
            {isDesktop && (
                <div className="mb-4 flex flex-col gap-3 px-6">
                    <div className="hidden w-fit items-center justify-center rounded-full bg-primary-50 p-2 md:flex">
                        <div className="rounded-full bg-primary-100 p-2 text-primary-600">
                            <Messages2 />
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-lg font-semibold text-grayscale-950">
                            {mode === 'edit'
                                ? t('comment-edit')
                                : t('writeAReview')}
                        </p>
                        <p className="hidden text-sm text-grayscale-700 md:block">
                            {mode === 'edit'
                                ? t('add-review-description')
                                : t('add-review-description')}
                        </p>
                    </div>
                </div>
            )}

            <div
                className={cn(
                    'flex flex-col gap-5',
                    !isDesktop && 'flex-1 overflow-y-auto'
                )}
            >
                <div className="flex flex-col gap-4 px-6">
                    {!!suggestedInstance && (
                        <ProductPreview
                            product={suggestedInstance}
                            showAffectPrice={showAffectPrice}
                        />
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
                                size="1.5rem"
                                count={watch('rating')}
                                error={errors?.rating?.message}
                            />
                            {watch('rating') > 0 && (
                                <span className="text-sm text-grayscale-600">
                                    {watch('rating') || 0} {t('star')}
                                </span>
                            )}
                        </div>
                    </div>

                    <InputWithActionButton
                        {...register('title')}
                        label={t('comment-title')}
                        placeholder={t('comment-title-placeholder')}
                        error={errors?.title?.message}
                        name="title"
                        value={watch('title')}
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
                        label={t('comment-text')}
                        placeholder={t('comment-text-placeholder')}
                        name="content"
                        value={watch('content')}
                        onChange={(e) =>
                            setValue('content', e.currentTarget.value)
                        }
                        rows={4}
                        error={errors?.content?.message}
                    />

                    {mode !== 'edit' && (
                        <UploadImage
                            label={t('upload-title-1')}
                            maxImages={maxImages}
                            filesID={(e) =>
                                setValue(
                                    'gallery',
                                    e?.map((item) => ({ fileId: item?.id })) ??
                                        []
                                )
                            }
                        />
                    )}

                    <CheckBox
                        label={t('review-anonymously')}
                        name="isAnonymous"
                        onChange={(e) =>
                            setValue('isAnonymous', e.currentTarget.checked)
                        }
                        checked={watch('isAnonymous')}
                        setChecked={(e) =>
                            setValue('isAnonymous', e as boolean)
                        }
                    />
                </div>
            </div>

            <div
                className={cn(
                    'mt-1 flex gap-3 px-6 py-4',
                    !isDesktop && 'border-t border-grayscale-100',
                    isDesktop && 'pt-3'
                )}
            >
                <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                    className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                >
                    {t('cancel')}
                </Button>
                <Button
                    loading={
                        mode === 'edit'
                            ? updateReviewMutation.isPending
                            : addReviewMutation.isPending
                    }
                    type="submit"
                    onClick={handleSubmit(submitForm)}
                    className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                >
                    {mode === 'edit' ? t('comment-edit') : t('review-register')}
                </Button>
            </div>
        </div>
    )
}
