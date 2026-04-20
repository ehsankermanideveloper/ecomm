'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import ReviewsEmptyIcon from '@/components/icons/reviewsEmpty'
import Loading from '@/components/loading/Loading'
import ConfirmModal from '@/components/modals/confirm-modal'
import ResponsiveModal from '@/components/modals/responsive-modal'
import ModalWriteReview from '@/components/modals/writeReview'
import { Pagination } from '@/components/ui/pagination'
import { Trash } from 'iconsax-react'

import useUserReviews, {
    type UserReviewsResultType,
} from '@/queries/reviews/useUserReviews'
import deleteReview from '@/queries/reviews/deleteReview'
import useResponsive from '@/lib/useResponsive'

import { ReviewItem } from './ReviewItem'
import {
    mapReviewToInitialProductData,
    mapReviewToInitialReviewData,
} from '../_utils/ReviewMappers'
import { useLightbox } from '@/components/lightbox/useLightbox'
import { Lightbox } from '@/components/lightbox'

const PAGE_SIZE = 10

export default function MyReviewsTab() {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const queryClient = useQueryClient()

    const [currentPage, setCurrentPage] = useState(1)
    const [editingReview, setEditingReview] =
        useState<UserReviewsResultType | null>(null)
    const [deletingReview, setDeletingReview] =
        useState<UserReviewsResultType | null>(null)

    const { data, isPending } = useUserReviews({
        page: currentPage,
        size: PAGE_SIZE,
    })
    const deleteMutation = useMutation({
        mutationKey: ['delete-review'],
        mutationFn: deleteReview,
    })

    const { open, images, initialIndex, openLightbox, closeLightbox } =
        useLightbox()

    const reviews = data?.result ?? []
    const pagination = data?.pagination
    const totalPages = Math.max(
        1,
        Math.ceil(
            (pagination?.total ?? 0) / (pagination?.pageSize ?? PAGE_SIZE)
        )
    )

    const handleDeleteConfirm = () => {
        if (!deletingReview?.id) {
            toast.error(t('message-wrong'))
            return
        }
        deleteMutation.mutate(deletingReview.id, {
            onSuccess: (res) => {
                toast.success(res?.snackbar?.message)
                queryClient.invalidateQueries({ queryKey: ['user-reviews'] })
                setDeletingReview(null)
            },
            onError: () => toast.error(t('message-wrong')),
        })
    }

    if (isPending) return <Loading />

    if (!reviews.length) {
        return (
            <div className="flex flex-col items-center justify-center gap-4 py-8">
                <ReviewsEmptyIcon width={250} height={200} />
                <p className="text-center text-2xl font-semibold text-grayscale-950">
                    {t('reviews-empty-title')}
                </p>
                <p className="text-center text-sm font-normal text-grayscale-700">
                    {t('reviews-empty-description')}
                </p>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-6">
            <Lightbox
                open={open}
                images={images}
                initialIndex={initialIndex}
                onClose={closeLightbox}
            />

            {/* Edit Modal */}
            <ResponsiveModal
                open={!!editingReview}
                onClose={() => setEditingReview(null)}
                modalName={isDesktop ? undefined : t('comment-edit')}
                className="max-w-2xl p-0"
                contentClassName="flex flex-col h-full min-h-0"
                desktopWidth="max-w-2xl"
            >
                {({ handleClose }) =>
                    editingReview && (
                        <ModalWriteReview
                            slug=""
                            mode="edit"
                            isDesktop={isDesktop}
                            initialProductData={mapReviewToInitialProductData(
                                editingReview
                            )}
                            initialReviewData={mapReviewToInitialReviewData(
                                editingReview
                            )}
                            onClose={() => {
                                setEditingReview(null)
                                handleClose()
                            }}
                        />
                    )
                }
            </ResponsiveModal>

            {/* Delete Confirm Modal */}
            <ConfirmModal
                open={!!deletingReview}
                onOpenChange={(open) => !open && setDeletingReview(null)}
                icon={
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-error-50 text-error-600">
                        <Trash
                            size={20}
                            className="h-9 w-9 rounded-full bg-error-100 p-1.5"
                        />
                    </div>
                }
                title="حذف نظر"
                description="آیا از حذف این نظر از لیست نظرات خود مطمئن هستید؟"
                cancelText={t('cancel')}
                confirmText={t('delete')}
                isConfirming={deleteMutation.isPending}
                onConfirm={handleDeleteConfirm}
                className="max-w-[480px]"
            />

            {/* Reviews List */}
            <div className="flex flex-col">
                {reviews.map((review, index) => (
                    <ReviewItem
                        key={review.id ?? index}
                        review={review}
                        isFirst={index === 0}
                        onEdit={setEditingReview}
                        onDelete={setDeletingReview}
                        onImageClick={openLightbox}
                    />
                ))}
            </div>

            {totalPages > 1 && (
                <div className="mt-4 flex justify-center">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            )}
        </div>
    )
}
