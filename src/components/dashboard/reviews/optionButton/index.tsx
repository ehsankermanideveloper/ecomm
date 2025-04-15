'use client'

import Modal2 from '@/components/modals/modal2'
import UpdateReview from '@/components/reviews/updateReview'
import { cn } from '@/lib/utils'
import deleteReview from '@/queries/reviews/deleteReview'
import { UserReviewsResultType } from '@/queries/reviews/useUserReviews'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Edit2, I3DRotate, More, Trash } from 'iconsax-react'
import { Loader2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useCallback, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { useOnClickOutside } from 'usehooks-ts'

type Props = {
    className?: string
} & UserReviewsResultType

export default function ReviewOptionButton({ className, ...review }: Props) {
    const t = useTranslations()
    const queryClient = useQueryClient()
    const [isOpen, setIsOpen] = useState(false)
    const [isModalDelete, setIsModalDelete] = useState(false)
    const [isModalEdit, setIsModalEdit] = useState(false)
    const refContainer = useRef(null)

    useOnClickOutside(refContainer, () => setIsOpen(false))

    const { mutateAsync, isPending } = useMutation({
        mutationFn: deleteReview,
    })

    const handleDelete = useCallback(() => {
        mutateAsync(review?.id || '', {
            onSuccess(data, variables, context) {
                if (data?.success) {
                    queryClient
                        .refetchQueries({
                            queryKey: ['user-reviews'],
                        })
                        .then(() => setIsModalDelete(false))
                } else toast.warning(data?.snackbar?.message)
            },
        })
    }, [])
    return (
        <div className={cn('relative', className)}>
            <button onClick={() => setIsOpen(true)}>
                <More
                    size={24}
                    color="#000"
                    variant="Outline"
                    className="rotate-90"
                />
            </button>

            <div
                ref={refContainer}
                className={`absolute end-full top-full flex w-48 flex-col gap-2 rounded-2xl bg-base-white p-4 ${isOpen ? 'visible' : 'invisible'}`}
                style={{ boxShadow: '0px 0px 40px 0px #45474533' }}
            >
                <Modal2
                    open={isModalEdit}
                    onClose={() => setIsModalEdit(false)}
                    trigger={
                        <button className="flex items-center gap-1 text-sm text-base-black">
                            {isPending ? (
                                <div className="text-primary-600">
                                    <I3DRotate
                                        size="16"
                                        className="animate-spin"
                                    />
                                </div>
                            ) : (
                                <Edit2 size={16} />
                            )}
                            {t('comment-edit')}
                        </button>
                    }
                    modalName=""
                    component={UpdateReview}
                    className="max-w-2xl p-0 lg:h-[90vh]"
                    componentProps={review}
                />

                <Modal2
                    open={isModalDelete}
                    onClose={() => setIsModalDelete(false)}
                    trigger={
                        <button className="flex items-center gap-1 text-sm text-error-600">
                            <Trash size={16} />
                            {t('comment-delete')}
                        </button>
                    }
                    modalName=""
                    component={
                        <div className="flex flex-col items-start gap-2">
                            <p className="text-xl font-semibold text-grayscale-950">
                                {t('review-delete')}
                            </p>
                            <p className="text-lg font-light text-grayscale-400">
                                {t('review-delete-message')}
                            </p>
                            <button
                                type="button"
                                className="mt-4 flex h-11 w-44 items-center justify-center rounded-lg bg-error-500 text-white"
                                onClick={handleDelete}
                            >
                                {isPending ? (
                                    <Loader2 className="animate-spin" />
                                ) : (
                                    t('delete')
                                )}
                            </button>
                        </div>
                    }
                    className="h-auto max-w-md"
                />
            </div>
        </div>
    )
}
