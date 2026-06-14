'use client'

import { useCallback, useEffect, useState } from 'react'

import Modal2 from '@/components/modals/modal2'
import { dismissStatusBanners } from '@/redux/cart/cartSlice'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import CartStatusChangesModal from './CartStatusChangesModal'

export default function CartStatusChangesModalHost() {
    const dispatch = useAppDispatch()
    const itemsWithBanners =
        useAppSelector((state) =>
            state?.cart?.cart?.cartItems?.filter(
                (item) =>
                    item?.statusBanners?.length &&
                    item?.statusBanners?.length > 0
            )
        ) ?? []

    const [open, setOpen] = useState(false)

    const handleDismiss = useCallback(() => {
        setOpen(false)
        dispatch(dismissStatusBanners())
    }, [dispatch])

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
            open={itemsWithBanners?.length > 0}
            onClose={() => handleDismiss()}
            className="h-[95dvh] z-[99] w-full gap-0 overflow-hidden rounded-2xl border-none p-0 lg:h-fit lg:max-h-[90vh] lg:w-[calc(100%-2rem)] lg:max-w-[42rem]"
        />
    )
}
