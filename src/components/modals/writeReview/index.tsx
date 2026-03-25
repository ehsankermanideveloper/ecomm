'use client'

import { SuggestedInstanceProps } from '@/components/product/type'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import useUrl from '@/hooks/useUrl'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'

import addReview, { CreateReviewProps } from '@/queries/reviews/addReview'
import useReviewUpdate from '@/queries/reviews/useReviewUpdate'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Messages2 } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { CheckBox, TextArea, UploadImage } from '../../form'
import Rating from '../../rating'
import ProductPreview from './ProductPreview'
import { Locale } from '@/i18n/routing'
import { getProductBySlugClient } from '@/queries/product/useProductData'
import { getProductData } from '@/queries/product/getProductData'

/** وقتی از بیرون دیتای محصول داریم (مثلاً از لیست آیتم‌های در انتظار نظر) */
export type ModalWriteReviewInitialProduct = {
    productInstanceId: string
    productId?: string
    preview?: Partial<SuggestedInstanceProps>
}

export type ReviewTargetType = 'product' | 'orderItem'
export type ReviewModalMode = 'create' | 'edit'

export type ModalWriteReviewInitialReview = {
    reviewId: string
    title?: string | null
    content?: string
    rating?: number
    positivePoints?: string[]
    negativePoints?: string[]
    tags?: string[]
    isAnonymous?: boolean
}

type Props = {
    slug: string
    onClose?: () => void
    /** وقتی ارسال شود، محصول از slug گرفته نمی‌شود و از همین دیتا استفاده می‌شود */
    initialProductData?: ModalWriteReviewInitialProduct
    /** پیش‌فرض روی محصول است تا استفاده‌های قبلی نشکند */
    reviewTarget?: ReviewTargetType
    /** فقط وقتی reviewTarget برابر orderItem باشد استفاده می‌شود */
    orderItemId?: string
    mode?: ReviewModalMode
    initialReviewData?: ModalWriteReviewInitialReview
    /** Optional isDesktop override for ResponsiveModal integration */
    isDesktop?: boolean
}

export default function ModalWriteReview({
    onClose = () => {},
    slug,
    initialProductData,
    reviewTarget = 'product',
    orderItemId,
    mode = 'create',
    initialReviewData,
    isDesktop: isDesktopProp,
}: Props) {
    const locale = useLocale() as Locale
    const { isDesktop: isDesktopHook } = useResponsive()
    const isDesktop = isDesktopProp ?? isDesktopHook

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

    const t = useTranslations()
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

    const url = useUrl()
    const queryClient = useQueryClient()
    const updateReviewMutation = useReviewUpdate()

    useEffect(() => {
        reset({
            title: initialReviewData?.title ?? '',
            content: initialReviewData?.content ?? '',
            rating: initialReviewData?.rating ?? 0,
            isAnonymous: initialReviewData?.isAnonymous ?? false,
            gallery: [],
            negativePoints: initialReviewData?.negativePoints ?? [],
            positivePoints: initialReviewData?.positivePoints ?? [],
            tags: initialReviewData?.tags ?? [],
            productId: undefined,
            orderItemId: undefined,
        })
    }, [initialReviewData, reset])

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
                'relative w-full overflow-y-auto lg:h-full lg:max-h-[95vh]',
                !isDesktop && 'flex h-full flex-col'
            )}
        >
            {/* Desktop: Header with Icon */}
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

            {/* Mobile: Scrollable Content */}
            <div
                className={cn(
                    'flex flex-col gap-5',
                    !isDesktop && 'flex-1 overflow-y-auto'
                )}
            >
                {/* Desktop: Separator after header */}
                {isDesktop && <Separator />}

                <div className="flex flex-col gap-4 px-6">
                    {!!suggestedInstance && (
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
                                size="1.5rem"
                                count={watch('rating')}
                                error={errors?.rating?.message}
                            />
                            <span className="text-sm text-grayscale-600">
                                {watch('rating') || 0} {t('star')}
                            </span>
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

                    {/* Mobile Divider before footer */}
                    {!isDesktop && <Separator />}
                </div>
            </div>

            {/* Footer with Buttons - Fixed at bottom on mobile */}
            <div
                className={cn(
                    'flex gap-3 px-6 py-4',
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
