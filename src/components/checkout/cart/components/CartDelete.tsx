'use client'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { useCartActions } from '@/queries/cart/useCart'
import { Trash } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import React, { Dispatch, SetStateAction, useCallback, useState } from 'react'

type Props = { productId: string }

export const CartDeleteModal = ({
    productId,
    setIsOpen,
}: { setIsOpen?: Dispatch<SetStateAction<boolean>> } & Props) => {
    const { deleteItemFromCart } = useCartActions()
    const t = useTranslations()

    const handleDeleteItem = useCallback(async () => {
        await deleteItemFromCart.mutateAsync(productId)
    }, [productId])

    return (
        <div className="relative">
            <div className="-mt-6 flex aspect-square w-12 items-center justify-center rounded-full border-8 border-error-50 bg-error-100">
                <Trash className="h-5 w-5 text-error-500" />
            </div>
            <p className="mt-4 text-lg font-semibold text-grayscale-950">
                {t('delete-product')}
            </p>
            <p className="text-sm font-normal text-grayscale-700">
                {t('delete-product-message')}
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

export default function CartDelete({ productId }: Props) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <Modal2
            open={isOpen}
            trigger={
                <Button
                    className="h-9 w-9 border-[#b0b0b0]"
                    variant="outline"
                    size="icon"
                    onClick={() => setIsOpen(true)}
                >
                    <Trash className="h-5 w-5 text-error-500" />
                </Button>
            }
            component={
                <CartDeleteModal productId={productId} setIsOpen={setIsOpen} />
            }
            className="max-w-[480px]"
        />
    )
}
