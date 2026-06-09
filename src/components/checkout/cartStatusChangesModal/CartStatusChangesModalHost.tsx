'use client'

import { useCallback, useEffect, useState } from 'react'

import Modal2 from '@/components/modals/modal2'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { dismissStatusBanners } from '@/redux/cart/cartSlice'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import CartStatusChangesModal from './CartStatusChangesModal'

export default function CartStatusChangesModalHost() {
    const dispatch = useAppDispatch()
    const itemsWithBanners =
        useAppSelector((state) => state.cart.changedItems) ?? []

    const [open, setOpen] = useState(false)

    useEffect(() => {
        if (itemsWithBanners?.length > 0) {
            setOpen(true)
        } else {
            setOpen(false)
        }
    }, [itemsWithBanners])

    const handleDismiss = useCallback(() => {
        setOpen(false)
        dispatch(dismissStatusBanners())
    }, [dispatch])

    if (!open || itemsWithBanners.length === 0) return null
    return (
        <Modal2
            component={
                <CartStatusChangesModal
                    items={itemsWithBanners}
                    onDismiss={handleDismiss}
                />
            }
            trigger={null}
            open={open}
            onClose={() => handleDismiss()}
            className="h-[95dvh] w-full gap-0 overflow-hidden rounded-2xl border-none p-0 lg:max-h-[90vh] lg:w-[calc(100%-2rem)] lg:max-w-[42rem]"
        />
    )
    return (
        <Dialog
            open={open}
            onOpenChange={(nextOpen) => !nextOpen && handleDismiss()}
        >
            <DialogContent
                showCloseButton={false}
                className="max-h-[90vh] w-[calc(100%-2rem)] max-w-[42rem] gap-0 overflow-hidden rounded-2xl border-none p-0"
                onInteractOutside={(event) => event.preventDefault()}
                onEscapeKeyDown={(event) => event.preventDefault()}
            >
                <CartStatusChangesModal
                    items={itemsWithBanners}
                    onDismiss={handleDismiss}
                />
            </DialogContent>
        </Dialog>
    )
}
