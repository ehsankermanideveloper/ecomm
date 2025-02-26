'use client'
import ModalAddToCart from '@/components/checkout/addTocartModal'
import Modal2 from '@/components/modals/modal2'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import ButtonModal from '../modal'
import { type ButtonAddToCart } from './type'

export default function ButtonAddToCart({
    className,
    productInstanceId,
}: ButtonAddToCart) {
    const t = useTranslations()
    const [open, setOpen] = useState<boolean>(false)
    const { addToCart, cart } = useCartActions()

    const handleAddToCart = () => {
        if (!productInstanceId) return
        addToCart.mutate({
            productInstanceId,
            qty: 1,
        })
    }

    useEffect(() => {
        if (addToCart.isSuccess && addToCart.data.success)
            setOpen(addToCart.isSuccess)
    }, [addToCart.isSuccess])

    return (
        <>
            <Modal2
                className="h-auto w-full rounded-t-3xl lg:max-w-[600px]"
                open={open}
                closeTime={open ? 4000 : undefined}
                modalName=""
                trigger={''}
                component={<ModalAddToCart {...cart} />}
            />

            <ButtonModal
                onClick={handleAddToCart}
                data-testid="addToCart"
                className={cn(
                    'flex h-12 w-60 items-center justify-center rounded-xl bg-primary-600 text-lg font-semibold text-white',
                    className
                )}
                style={{ boxShadow: '0px 8px 40px 0px #10182833' }}
                aria-label={t('addToCart')}
            >
                {t('addToCart')}
            </ButtonModal>
        </>
    )
}
