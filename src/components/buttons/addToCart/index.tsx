'use client'
import ModalAddToCart from '@/components/checkout/addTocartModal'
import Modal2 from '@/components/modals/modal2'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import useProductData from '@/queries/product/useProductData'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import ButtonModal from '../modal'
import { type ButtonAddToCart } from './type'
import { Button } from '@/components/ui/button'
import { ShoppingCart } from 'iconsax-react'

export default function ButtonAddToCart({
    className,
    productInstanceId,
}: ButtonAddToCart) {
    const t = useTranslations()
    const [open, setOpen] = useState<boolean>(false)
    const [qty, setQty] = useState<number>(1)
    const { addToCart, cart } = useCartActions()
    const { suggestedInstance } = useProductData()

    const amount = suggestedInstance?.amount
    const productId = productInstanceId ?? suggestedInstance?.id

    const handleAddToCart = () => {
        if (!productId) return
        addToCart.mutate({
            productInstanceId: productId,
            qty,
        })
    }

    useEffect(() => {
        if (addToCart.isSuccess && addToCart.data.success) {
            setOpen(addToCart.isSuccess)
            setQty(1)
        }
    }, [addToCart.isSuccess])

    const handleAddQty = () => {
        if (qty <= suggestedInstance?.amount) setQty((oldQty) => oldQty + 1)
    }
  const handleMinesQty = () => {
        if (qty >1) setQty((oldQty) => oldQty - 1)
    }

    if (!productId && cart) return null

    if (amount && amount > 0)
        return (
            <div className="flex flex-row items-center justify-between gap-7 w-full">
                <div className="lg:mt-4 flex h-12 flex-row items-center justify-center">
                    <Button
                        disabled={qty <= 1}
                        onClick={handleMinesQty}
                        variant={'outline'}
                        className="text text-xl rounded-te-none rounded-be-none"
                    >
                        -
                    </Button>
                    <Button
                        disabled
                        variant={'outline'}
                        className="w-10 rounded-none border-l-0 border-r-0 border-grayscale-300 bg-grayscale-100 text-sm"
                    >
                        {qty}
                    </Button>
                    <Button
                        disabled={qty >= suggestedInstance?.amount}
                        onClick={handleAddQty}
                        variant={'outline'}
                        className="text-xl rounded-ts-none rounded-bs-none"
                    >
                        +
                    </Button>
                </div>
                <Modal2
                    className="h-auto w-full rounded-t-3xl lg:max-w-[600px]"
                    open={open}
                    closeTime={open ? 4000 : undefined}
                    modalName=""
                    trigger={''}
                    component={
                        <ModalAddToCart
                            {...cart}
                            productInstanceId={productId}
                        />
                    }
                />

                <ButtonModal
                    onClick={handleAddToCart}
                    data-testid="addToCart"
                    className={cn(
                        'flex h-12 w-60 flex-row items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm lg:text-lg font-semibold text-white lg:w-full',
                        className
                    )}
                    style={{ boxShadow: '0px 8px 40px 0px #10182833' }}
                    aria-label={t('addToCart')}
                >
                    <ShoppingCart /> {t('addToCart')}
                </ButtonModal>
            </div>
        )

    return (
        <p className="font-semibold capitalize text-error-600">
            {t('out-of-stock')}
        </p>
    )
}
