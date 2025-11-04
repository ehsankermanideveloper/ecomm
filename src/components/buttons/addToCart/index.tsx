'use client'
import ModalAddToCart from '@/components/checkout/addTocartModal'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import useLocale from '@/hooks/useLocale'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import useProductData from '@/queries/product/useProductData'
import { InfoCircle, ShoppingCart } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import ButtonModal from '../modal'
import { type ButtonAddToCart } from './type'
import { Link } from '@/navigation'

export default function ButtonAddToCart({
    className,
    productInstanceId,
    showOutOfStuckText = true,
    minimal = false,
}: ButtonAddToCart) {
    const t = useTranslations()
    const { locale } = useLocale()
    const [open, setOpen] = useState<boolean>(false)
    const [qty, setQty] = useState<number>(1)
    const { addToCart, cart, updateCartItemQuantity } = useCartActions()
    const { suggestedInstance, canAddToCart, selectedInstances } =
        useProductData()
    const productId = productInstanceId ?? suggestedInstance?.id
    const amount = selectedInstances.find(
        (item) => item.id === productId
    )?.amount

    const productOnCart = cart?.cartItems?.filter(
        (item) => item.productInstanceId === productId
    )?.[0]

    useEffect(() => {
        if (productOnCart?.qty && productOnCart?.qty !== qty)
            setQty(productOnCart?.qty)
    }, [productOnCart?.qty])

    useEffect(() => {
        const timer = setTimeout(() => {
            if (open) setOpen(false)
        }, 5000)
        return clearTimeout(timer)
    }, [open])

    const showWarningToast = () => {
        toast.error(
            <div
                dir={locale?.direction}
                className="flex w-full flex-col items-start justify-start gap-4 p-4 text-error-700 lg:flex-row"
            >
                <InfoCircle size="32" />
                <div className="flex flex-col justify-start gap-2">
                    <p className="text-lg font-bold">
                        {t('no-options-selected')}
                    </p>
                    <p>
                        {t(
                            'It-seems-you-haven-selected-variant-yet-please-choose-an-option-(such-as-size-color-or-model)-before-proceeding'
                        )}
                    </p>
                </div>
            </div>,
            {
                icon: false,
                className:
                    'bg-error-50 w-[90vw] lg:w-[700px] text-error-700 border border-error-700 text-red-700 rounded relative p-0',
                style: { background: '#fff1f3' },
            }
        )
    }

    const handleAddToCart = () => {
        if (!canAddToCart() && !productInstanceId) {
            showWarningToast()
            return
        }

        if (!productId) return
        addToCart.mutate({
            productInstanceId: productId,
            qty,
        })
    }

    useEffect(() => {
        if (addToCart.isSuccess && addToCart.data?.success) {
            setOpen(addToCart.isSuccess)
            setQty(1)
        }
    }, [addToCart.isSuccess])

    useEffect(() => {
        const timer = setTimeout(() => {
            if (qty !== productOnCart?.qty && productOnCart?.productInstanceId)
                updateCartItemQuantity?.mutate({
                    itemId: productOnCart?.id,
                    qty,
                })
        }, 1000)

        return () => clearTimeout(timer)
    }, [qty])

    const handleAddQty = () => {
        if (qty <= suggestedInstance?.amount) setQty((oldQty) => oldQty + 1)
    }
    const handleMinesQty = () => {
        if (qty > 1) setQty((oldQty) => oldQty - 1)
    }

    if (!productId && cart)
        return (
            <ButtonModal
                disabled
                onClick={handleAddToCart}
                data-testid="addToCart"
                className={cn(
                    'flex h-12 w-60 flex-row items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm font-semibold text-white lg:w-full',
                    className
                )}
                aria-label={t('addToCart')}
            >
                {minimal ? (
                    <>{t('addToCart-minimal')}</>
                ) : (
                    <>
                        <ShoppingCart /> {t('addToCart')}
                    </>
                )}
            </ButtonModal>
        )

    if (amount && amount > 0 && !productInstanceId && productOnCart)
        return (
            <div className="flex w-full flex-row items-center justify-between gap-7">
                <div className="flex h-12 flex-row items-center justify-center">
                    <Button
                        disabled={qty <= 1}
                        onClick={handleMinesQty}
                        variant={'outline'}
                        className="text text-xl rounded-te-none rounded-be-none"
                    >
                        -
                    </Button>
                    <Button
                        variant={'outline'}
                        className="w-10 cursor-default rounded-none border-l-0 border-r-0 border-grayscale-300 bg-grayscale-100 text-sm text-grayscale-950"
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
                    onClose={() => setOpen(false)}
                    // closeTime={open ? 4000 : undefined}
                    modalName=""
                    trigger={''}
                    component={() => (
                        <ModalAddToCart
                            {...cart}
                            productInstanceId={productId}
                        />
                    )}
                />
                <Link href={'/cart'} className="w-full">
                    <Button
                        variant={'outline'}
                        data-testid="addToCart"
                        className={cn(
                            'w-full gap-2 border-primary-600 font-semibold text-primary-600',
                            className
                        )}
                        aria-label={t('cart')}
                    >
                        <ShoppingCart /> {t('cart')}
                    </Button>
                </Link>
            </div>
        )
    if (amount && amount > 0)
        return (
            <ButtonModal
                onClick={handleAddToCart}
                data-testid="addToCart"
                className={cn(
                    'flex h-12 w-60 flex-row items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 text-sm font-semibold text-white',
                    className
                )}
                aria-label={t('addToCart')}
            >
                {minimal ? (
                    <>{t('addToCart-minimal')}</>
                ) : (
                    <>
                        <ShoppingCart /> {t('addToCart')}
                    </>
                )}
            </ButtonModal>
        )
    return (
        <p className="flex flex-col items-start gap-4 text-lg font-semibold capitalize text-grayscale-950">
            {showOutOfStuckText && t('out-of-stock')}
            <Button
                disabled
                onClick={handleAddToCart}
                data-testid="addToCart"
                className={cn(
                    'flex h-12 w-60 flex-row items-center justify-center gap-2 rounded-xl text-sm font-semibold lg:w-full',
                    className
                )}
                aria-label={t('addToCart')}
            >
                {minimal ? (
                    <>{t('addToCart-minimal')}</>
                ) : (
                    <>
                        <ShoppingCart /> {t('addToCart')}
                    </>
                )}
            </Button>
        </p>
    )
}
