'use client'

import Modal2 from '@/components/modals/modal2'
import UpdateReview from '@/components/reviews/updateReview'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import { Button } from '@/components/ui/button'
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
import DeleteReViewModal from '../DeleteReViewModal'
import CustomModal from '@/components/modals/CustomModal'

type Props = {
    className?: string
} & UserReviewsResultType

export default function ReviewOptionButton({ className, ...review }: Props) {
    const t = useTranslations()
    const { setModal } = useShowModal()
    const [isOpen, setIsOpen] = useState(false)
    const [isModalDelete, setIsModalDelete] = useState(false)
    const [isModalEdit, setIsModalEdit] = useState(false)
    const refContainer = useRef(null)
    const deleteButtonRef = useRef<HTMLButtonElement>(null)
    const editButtonRef = useRef<HTMLButtonElement>(null)

    useOnClickOutside(refContainer, () => setIsOpen(false))

    return (
        <div className={cn('relative', className)}>
            <Modal2
                open={isModalEdit}
                onClose={() => setIsModalEdit(false)}
                trigger={
                    <button
                        ref={editButtonRef}
                        className="hidden items-center gap-1 text-sm text-base-black"
                    >
                        <Edit2 size={16} />

                        {t('comment-edit')}
                    </button>
                }
                modalName=""
                component={UpdateReview}
                className="max-w-2xl p-0 lg:h-[90vh]"
                componentProps={review}
            />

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
                <button
                    onClick={() => editButtonRef?.current?.click()}
                    className="flex items-center gap-1 text-sm text-base-black"
                >
                    <Edit2 size={16} />

                    {t('comment-edit')}
                </button>

                <CustomModal
                    className="z-[61] h-full w-full p-0 lg:h-fit lg:w-fit"
                    modalName=""
                    trigger={''}
                    component={<DeleteReViewModal {...review} />}
                />

                <button
                    type="button"
                    className="flex items-center gap-1 text-sm text-error-600"
                >
                    <Trash size={16} />
                    {t('comment-delete')}
                </button>
            </div>
        </div>
    )
}
