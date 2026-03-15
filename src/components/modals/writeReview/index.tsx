'use client'
import { InputWithActionButton } from '@/components/form/inputWithActionButton'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import useUrl from '@/hooks/useUrl'
import addReview, { CreateReviewProps } from '@/queries/reviews/addReview'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Messages2 } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { CheckBox, TextArea, UploadImage } from '../../form'
import Rating from '../../rating'
import ProductPreview from './ProductPreview'
import { cn } from '@/lib/utils'
import useResponsive from '@/lib/useResponsive'
import { getProductData } from '@/queries/product/getProductData'
import { Locale } from '@/i18n/routing'

type Props = {
    slug: string
    onClose?: () => void
    /** Optional isDesktop override for ResponsiveModal integration */
    isDesktop?: boolean
}

export default function ModalWriteReview({
    onClose = () => {},
    slug,
    isDesktop: isDesktopProp,
}: Props) {
    const locale = useLocale() as Locale
    const { isDesktop: isDesktopHook } = useResponsive()
    const isDesktop = isDesktopProp ?? isDesktopHook

    const { data } = useQuery({
        queryKey: [slug],
        queryFn: async () => await getProductData({ locale, slug }),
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
        <div
            className={cn(
                'relative w-full',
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
                            {t('writeAReview')}
                        </p>
                        <p className="hidden text-sm text-grayscale-700 md:block">
                            {t('add-review-description')}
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
                    loading={addReviewMutation.isPending}
                    type="submit"
                    onClick={handleSubmit(submitForm)}
                    className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                >
                    {t('review-register')}
                </Button>
            </div>
        </div>
    )
}
