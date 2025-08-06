'use client'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import deleteFavorite from '@/queries/wishlists/deleteFavorite'
import useFavorites from '@/queries/wishlists/useFavorites'
import { useMutation } from '@tanstack/react-query'
import { Trash } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { Dispatch, SetStateAction, useCallback, useState } from 'react'

type Props = { productId: string }

export const FavoriteDeleteModal = ({
    productId,
    setIsOpen,
}: { setIsOpen?: Dispatch<SetStateAction<boolean>> } & Props) => {
    const t = useTranslations()
    const { refetch } = useFavorites()

    const deleteFav = useMutation({
        mutationKey: ['delete-favorite', { productId }],
        mutationFn: deleteFavorite,
        onSuccess: (res) => {
            if (res?.success) {
                refetch()
                setIsOpen?.(false)
            }
        },
    })

    const handleDeleteItem = useCallback(async () => {
        await deleteFav.mutateAsync(productId)
    }, [productId])

    return (
        <div className="relative">
            <div className="-mt-6 flex aspect-square w-12 items-center justify-center rounded-full border-8 border-error-50 bg-error-100">
                <Trash className="h-5 w-5 text-error-500" />
            </div>
            <p className="mt-4 text-lg font-semibold text-grayscale-950">
                {t('remove-from-favorites')}
            </p>
            <p className="text-sm font-normal text-grayscale-700">
                {t('remove-from-favorites-message')}
            </p>
            <div className="mt-6 flex items-center gap-4">
                <Button
                    type="button"
                    onClick={() => setIsOpen?.(false)}
                    variant="outline"
                    className="text-grayscale-700"
                >
                    {t('cancel')}
                </Button>
                <Button
                    type="button"
                    onClick={handleDeleteItem}
                    className="bg-error-500"
                >
                    {t('delete-product')}
                </Button>
            </div>
        </div>
    )
}

export default function FavoriteDelete({ productId }: Props) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <Modal2
            open={isOpen}
            trigger={
                <button
                    className="flex aspect-square w-12 items-center justify-center rounded-xl border border-[#DF5D54] text-[#DF5D54]"
                    onClick={() => setIsOpen(true)}
                    title="Delete this product to your wish list"
                >
                    <Trash variant="Outline" size="1.5rem" />
                </button>
            }
            component={
                <FavoriteDeleteModal
                    productId={productId}
                    setIsOpen={setIsOpen}
                />
            }
            className="max-w-[480px]"
        />
    )
}
