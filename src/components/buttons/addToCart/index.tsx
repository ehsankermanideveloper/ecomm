'use client'
import ModalAddToCart from '@/components/checkout/addTocartModal'
import ShowItemQuantity from '@/components/checkout/cart/components/ShowItemQuantity'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import useLocale from '@/hooks/useLocale'
import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'
import useProductData from '@/queries/product/useProductData'
import { InfoCircle, ShoppingCart } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import ButtonModal from '../modal'
import { type ButtonAddToCart } from './type'
import { Link } from '@/navigation'

export default function ButtonAddToCart({
    className,
    productInstanceId,
}: ButtonAddToCart) {
    const t = useTranslations()
    const { locale } = useLocale()
    const [open, setOpen] = useState<boolean>(false)
    const [qty, setQty] = useState<number>(1)
    const { addToCart, cart } = useCartActions()
    const { suggestedInstance, canAddToCart } = useProductData()

    useEffect(() => {
        const timer = setTimeout(() => {
            if (open) setOpen(false)
        }, 5000)
        return clearTimeout(timer)
    }, [open])

    const amount = suggestedInstance?.amount
    const productId = productInstanceId ?? suggestedInstance?.id

    const cartProductInstance = useMemo(() => {
        return cart?.cartItems?.find(
            (item) => item.productInstanceId === productId
        )
    }, [cart, productId])

    useEffect(() => {
        console.log({ productInstanceId })
        console.log({ cartProductInstance })
        console.log({ cart })
    }, [cart])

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
        if (addToCart.isSuccess && addToCart?.data && addToCart?.data.success) {
            setOpen(addToCart.isSuccess)
            setQty(1)
        }
    }, [addToCart.isSuccess])

    const handleAddQty = () => {
        if (qty <= suggestedInstance?.amount) setQty((oldQty) => oldQty + 1)
    }
    const handleMinesQty = () => {
        if (qty > 1) setQty((oldQty) => oldQty - 1)
    }

    if (!productId && cart) return null

    if (amount && amount > 0)
        return (
            <>
                <div className="flex w-full flex-row items-center justify-between gap-7">
                    {cartProductInstance?.productInstanceId ? (
                        <div className="mt-4 flex w-full gap-4">
                            <ShowItemQuantity product={cartProductInstance} />
                            <Link
                                href="/cart"
                                className="flex h-12 w-60 flex-row items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm font-semibold text-white lg:w-full lg:text-lg"
                            >
                                {t('checkout')}
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="flex h-12 flex-row items-center justify-center lg:mt-4">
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
                            <ButtonModal
                                onClick={handleAddToCart}
                                data-testid="addToCart"
                                className={cn(
                                    'flex h-12 w-60 flex-row items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm font-semibold text-white lg:w-full lg:text-lg',
                                    className
                                )}
                                style={{
                                    boxShadow: '0px 8px 40px 0px #10182833',
                                }}
                                aria-label={t('addToCart')}
                            >
                                <ShoppingCart /> {t('addToCart')}
                            </ButtonModal>
                        </>
                    )}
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
            </>
        )

    return (
        <p className="mt-4 flex h-12 items-center font-semibold capitalize text-error-600">
            {t('out-of-stock')}
        </p>
    )
}
