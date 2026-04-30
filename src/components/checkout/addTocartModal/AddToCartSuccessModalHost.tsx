'use client'

import ModalAddToCart from '.'
import Modal2 from '@/components/modals/modal2'
import {
    closeAddToCartSuccessModal,
    selectAddToCartSuccessModal,
} from '@/redux/modal/modalSlice'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { SetStateAction, useCallback } from 'react'
import { useMediaQuery } from 'usehooks-ts'

export default function AddToCartSuccessModalHost() {
    const dispatch = useAppDispatch()
    const cart = useAppSelector((s) => s.cart.cart)
    const { open, productInstanceId } = useAppSelector(
        selectAddToCartSuccessModal
    )
    const isMdOrLarger = useMediaQuery('(min-width: 768px)')

    const setOpen = useCallback(
        (value: SetStateAction<boolean>) => {
            const next =
                typeof value === 'function' ? value(open) : value
            if (!next) dispatch(closeAddToCartSuccessModal())
        },
        [dispatch, open]
    )

    const handleClose = useCallback(() => {
        dispatch(closeAddToCartSuccessModal())
    }, [dispatch])

    if (!cart) return null

    return (
        <Modal2
            className="flex-col p-0"
            direction={isMdOrLarger ? 'left' : 'bottom'}
            open={open}
            onClose={handleClose}
            modalName=""
            trigger={''}
            component={() => (
                <ModalAddToCart
                    {...cart}
                    productInstanceId={productInstanceId ?? undefined}
                    setOpen={setOpen}
                />
            )}
        />
    )
}
