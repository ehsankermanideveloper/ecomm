'use client'

import { Button } from '@/components/ui/button'
import ResponsiveModal from '@/components/modals/responsive-modal'
import { CloseCircle } from 'iconsax-react'
import useResponsive from '@/lib/useResponsive'
import { ReactNode, useState, useCallback, useMemo } from 'react'
import { cn } from '@/lib/utils'
import { TextArea } from '@/components/form/textArea'
import { Rating } from '@/components/ui/rating'
import Cards from '@/components/icons/cards'
import { useTranslations } from 'next-intl'

/**
 * WriteReviewModal - Modal for writing product reviews
 *
 * Desktop (~lg):
 * - ~400px centered Dialog modal
 * - CardTick icon (aligned)
 * - Title below icon
 * - Form fields for review
 * - Buttons side by side (not full width)
 *
 * Mobile (<lg):
 * - Full-screen Drawer
 * - ArrowRight + Title header
 * - Form fields (scrollable)
 * - Buttons at bottom with divider
 */
interface WriteReviewModalProps {
    open?: boolean
    onClose?: () => void
    trigger?: ReactNode
    title?: string
    description?: string
    onSubmit?: (rating: number, comment: string) => void
    className?: string
}

// Inner component to avoid re-renders affecting the form
function ReviewFormContent({
    isDesktop,
    title,
    description,
    rating,
    setRating,
    comment,
    setComment,
    handleSubmit,
    isFormValid,
    handleClose,
    t,
}: {
    isDesktop: boolean
    title: string
    description?: string
    rating: number
    setRating: (value: number) => void
    comment: string
    setComment: (value: string) => void
    handleSubmit: () => void
    isFormValid: boolean
    handleClose: () => void
    t: ReturnType<typeof useTranslations<'writeReview'>>
}) {
    // Desktop header with icon (like Modal2)
    const desktopHeader = useMemo(
        () => (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50">
                <div className="flex aspect-square w-7 items-center justify-center rounded-full bg-primary-100">
                    <Cards size="20" className="text-primary-600" />
                </div>
            </div>
        ),
        []
    )

    return (
        <div
            className={cn(
                'relative w-full',
                !isDesktop && 'flex h-full flex-col'
            )}
        >
            {/* Desktop: Header with Icon */}
            {isDesktop && <div className="mb-4">{desktopHeader}</div>}

            {/* Content */}
            <div
                className={cn(
                    'min-h-0 flex flex-col gap-4',
                    !isDesktop && 'flex-1 overflow-y-auto'
                )}
            >
                {/* Title - Desktop: below header, Mobile: in drawer header */}
                {isDesktop && (
                    <h2 className="text-lg font-bold text-black">{title}</h2>
                )}

                {/* Description */}
                {description && (
                    <p className="text-sm text-grayscale-700">{description}</p>
                )}

                {/* Rating Question */}
                <p className="text-base-box text-sm font-semibold">
                    {t('ratingQuestion')}
                </p>

                {/* Star Rating */}
                <div className="flex items-center gap-4">
                    <Rating
                        value={rating}
                        onChange={setRating}
                        className="gap-3"
                    />

                    {/* Rating text */}
                    <span className="text-sm font-normal text-neutral-500">
                        {rating > 0 ? `${rating}.0` : '0.0'} {t('ratingPoints')}
                    </span>
                </div>

                {/* Review Textarea */}
                <div className="pt-2">
                    <TextArea
                        label={t('label')}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder={t('placeholder')}
                        rows={4}
                    />
                </div>
            </div>

            {/* Actions */}
            <div
                className={cn(
                    'flex flex-col gap-2 pt-4',
                    !isDesktop &&
                        'sticky bottom-0 border-t border-grayscale-100 bg-white p-4'
                )}
            >
                <div className={cn('flex items-center gap-2')}>
                    <Button
                        variant="outline"
                        onClick={handleClose}
                        className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                    >
                        {t('cancel')}
                    </Button>
                    <Button
                        variant="secondary"
                        onClick={handleSubmit}
                        disabled={!isFormValid}
                        className={cn(isDesktop ? 'flex-none px-6' : 'flex-1')}
                    >
                        {t('submit')}
                    </Button>
                </div>
            </div>
        </div>
    )
}

export function WriteReviewModal({
    open,
    onClose,
    trigger,
    title = 'نوشتن بازخورد',
    description,
    onSubmit,
    className,
}: WriteReviewModalProps): React.ReactNode {
    const { isDesktop } = useResponsive()
    const [rating, setRating] = useState(0)
    const [comment, setComment] = useState('')

    const handleSubmit = useCallback(() => {
        onSubmit?.(rating, comment)
        onClose?.()
    }, [onSubmit, onClose, rating, comment])

    const isFormValid = useCallback((): boolean => {
        return rating > 0
    }, [rating])

    const t = useTranslations('writeReview')

    return (
        <ResponsiveModal
            open={open}
            onClose={onClose}
            trigger={trigger}
            modalName={isDesktop ? undefined : title}
            mobileBodyScroll
            className={className}
            contentClassName="flex flex-col h-full"
        >
            {({ handleClose }) => (
                <ReviewFormContent
                    isDesktop={isDesktop}
                    title={title}
                    description={description}
                    rating={rating}
                    setRating={setRating}
                    comment={comment}
                    setComment={setComment}
                    handleSubmit={handleSubmit}
                    isFormValid={isFormValid()}
                    handleClose={handleClose}
                    t={t}
                />
            )}
        </ResponsiveModal>
    )
}

export default WriteReviewModal
