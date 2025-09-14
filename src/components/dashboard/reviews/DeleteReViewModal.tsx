import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import { Button } from '@/components/ui/button'
import deleteReview from '@/queries/reviews/deleteReview'
import { UserReviewsResultType } from '@/queries/reviews/useUserReviews'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Trash } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import React from 'react'
import { toast } from 'react-toastify'

type DeleteReViewModalProps = {
    className?: string
} & UserReviewsResultType

export default function DeleteReViewModal({ id }: DeleteReViewModalProps) {
    const queryClient = useQueryClient()
    const t = useTranslations()
    const { hideModal } = useShowModal()
    const { mutateAsync, isPending } = useMutation({
        mutationFn: deleteReview,
    })

    const handleDelete = () => {
        mutateAsync(id || '', {
            onSuccess(data) {
                if (data?.success) {
                    queryClient.refetchQueries({
                        queryKey: ['user-reviews'],
                    })
                    hideModal()
                } else toast.warning(data?.snackbar?.message)
            },
        })
    }
    return (
        <div className="flex flex-col items-start gap-6 p-6">
            <div className="flex h-12 w-12 flex-row items-center justify-center rounded-full bg-error-50 text-error-600">
                <Trash
                    size={16}
                    className="h-9 w-9 rounded-full bg-error-100 p-1"
                />
            </div>
            <p className="text-xl font-semibold text-grayscale-950">
                {t('review-delete')}
            </p>
            <p className="text-lg font-light text-grayscale-700">
                {t('review-delete-message')}
            </p>
            <section className="flex flex-row items-center justify-start gap-6">
                <Button onClick={hideModal} variant={'outline'}>
                    {t('cancel')}
                </Button>
                <Button
                    disabled={isPending}
                    loading={isPending}
                    type="button"
                    className="flex w-40 items-center justify-center rounded-lg bg-error-500 text-white"
                    onClick={handleDelete}
                >
                    {t('delete')}
                </Button>
            </section>
        </div>
    )
}
