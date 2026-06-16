'use client'

import { useCallback } from 'react'

import Modal2 from '@/components/modals/modal2'
import { dismissStatusBanners } from '@/redux/cart/cartSlice'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import CartStatusChangesModal from './CartStatusChangesModal'

type Props = {
    open?: boolean
    onOpenChange?: (open: boolean) => void
}

export default function CartStatusChangesModalHost({
    open: controlledOpen,
    onOpenChange,
}: Props = {}) {
    const dispatch = useAppDispatch()
    const itemsWithBanners =
        useAppSelector((state) =>
            state?.cart?.cart?.cartItems?.filter(
                (item) =>
                    item?.statusBanners?.length &&
                    item?.statusBanners?.length > 0
            )
        ) ?? []

    const isControlled = controlledOpen !== undefined
    const modalOpen = isControlled
        ? controlledOpen
        : itemsWithBanners.length > 0

    const handleDismiss = useCallback(() => {
        onOpenChange?.(false)
        dispatch(dismissStatusBanners())
    }, [dispatch, onOpenChange])

    const handleClose = useCallback(() => {
        onOpenChange?.(false)
    }, [onOpenChange])

    if (itemsWithBanners.length === 0) return null

    return (
        <Modal2
            component={
                <CartStatusChangesModal
                    items={itemsWithBanners}
                    onDismiss={handleDismiss}
                />
            }
            trigger={null}
            open={modalOpen}
            onClose={isControlled ? handleClose : handleDismiss}
            className="h-[95dvh] z-[99] w-full gap-0 overflow-hidden rounded-2xl border-none p-0 lg:h-fit lg:max-h-[90vh] lg:w-[calc(100%-2rem)] lg:max-w-[42rem]"
        />
    )
}
