'use client'
import ModalAddToCart from '@/components/checkout/addTocartModal'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import useLocale from '@/hooks/useLocale'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { useCartActions } from '@/queries/cart/useCart'
import useProductData from '@/queries/product/useProductData'
import { InfoCircle, ShoppingCart } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { useMediaQuery } from 'usehooks-ts'
import ButtonModal from '../modal'
import { type ButtonAddToCart } from './type'
import useProductPrice from '@/queries/product/useProductPrice'
import { useParams } from 'next/navigation'

export default function ButtonAddToCart({
    className,
    productInstanceId,
    showOutOfStuckText = true,
    minimal = false,
}: ButtonAddToCart) {
    const t = useTranslations()
    const { locale } = useLocale()
    const { slug } = useParams()

    const [open, setOpen] = useState<boolean>(false)
    const [qty, setQty] = useState<number>(1)

    const { addToCart, cart, updateCartItemQuantity } = useCartActions()
    const { suggestedInstance, canAddToCart } = useProductData()

    const { productSuggestedQuantity } = useProductPrice(slug as string)

    const productId = productInstanceId ?? suggestedInstance?.id
    const quantity = productSuggestedQuantity(productId)

    const productOnCart = cart?.cartItems?.filter(
        (item) => item.productInstanceId === productId
    )?.[0]

    const isMdOrLarger = useMediaQuery('(min-width: 768px)')

    useEffect(() => {
        if (productOnCart?.qty && productOnCart?.qty !== qty)
            setQty(productOnCart?.qty)
    }, [productOnCart?.qty])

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
                style: { background: '#FDEFEF' },
            }
        )
    }

    const handleAddToCart = () => {
        if (!canAddToCart() && !productInstanceId) {
            showWarningToast()
            return
        }

        if (!productId) return
        addToCart.mutate(
            {
                productInstanceId: productId,
                qty,
            },
            {
                onSuccess: (response) => {
                    if (response?.success) {
                        setOpen(true)
                        setQty(1)
                    }
                },
            }
        )
    }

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
        if (qty <= quantity) setQty((oldQty) => oldQty + 1)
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
                    <>{t('addToCart')}</>
                ) : (
                    <>
                        <ShoppingCart /> {t('addToCart')}
                    </>
                )}
            </ButtonModal>
        )

    if (quantity > 0 && !productInstanceId && productOnCart)
        return (
            <div className="flex w-full flex-row items-center gap-4">
                <div className="flex h-12 flex-row items-center justify-center rounded-lg border border-grayscale-300 bg-base-white">
                    <Button
                        disabled={qty >= quantity}
                        onClick={handleAddQty}
                        variant="outline"
                        className="w-12 border-none bg-base-white p-3 text-xl text-grayscale-950"
                    >
                        +
                    </Button>
                    <span className="flex h-12 w-12 items-center justify-center border border-grayscale-300 bg-grayscale-50 p-3 text-lg font-semibold text-grayscale-950">
                        {qty}
                    </span>
                    <Button
                        disabled={qty <= 1}
                        onClick={handleMinesQty}
                        variant="outline"
                        className="w-12 border-none bg-base-white p-3 text-xl text-grayscale-950"
                    >
                        -
                    </Button>
                </div>

                <Modal2
                    className="flex-col p-0"
                    direction={isMdOrLarger ? 'left' : 'bottom'}
                    open={open}
                    onClose={() => setOpen(false)}
                    modalName=""
                    trigger={''}
                    component={() => (
                        <ModalAddToCart
                            {...cart}
                            productInstanceId={productId}
                            setOpen={setOpen}
                        />
                    )}
                />

                <Link href={'/cart'} className="hidden px-5 py-3 lg:block">
                    <span className="text-md font-semibold text-primary-600 underline">
                        {t('cart-view')}
                    </span>
                </Link>

                <Link href={'/cart'} className="w-full lg:hidden">
                    <Button className="h-12 w-full border-primary-50 bg-primary-50 text-sm font-semibold text-primary-600">
                        {t('cart-view')}
                    </Button>
                </Link>
            </div>
        )
    if (quantity > 0)
        return (
            <>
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
                        <>{t('addToCart')}</>
                    ) : (
                        <>
                            <ShoppingCart /> {t('addToCart')}
                        </>
                    )}
                </ButtonModal>
                <Modal2
                    className="flex-col p-0"
                    direction={isMdOrLarger ? 'left' : 'bottom'}
                    open={open}
                    onClose={() => setOpen(false)}
                    modalName=""
                    trigger={''}
                    component={() => (
                        <ModalAddToCart
                            {...cart}
                            productInstanceId={productId}
                            setOpen={setOpen}
                        />
                    )}
                />
            </>
        )

    return (
        <>
            <p className="flex flex-col items-start gap-4 text-lg font-semibold capitalize text-grayscale-950">
                {showOutOfStuckText ? (
                    t('out-of-stock')
                ) : (
                    <Button
                        onClick={handleAddToCart}
                        data-testid="addToCart"
                        className={cn(
                            'flex h-12 w-60 flex-row items-center justify-center gap-2 rounded-xl text-sm font-semibold lg:w-full',
                            className
                        )}
                        aria-label={t('addToCart')}
                    >
                        {minimal ? (
                            <>{t('addToCart')}</>
                        ) : (
                            <>
                                <ShoppingCart /> {t('addToCart')}
                            </>
                        )}
                    </Button>
                )}
            </p>
            <Modal2
                className="flex-col p-0"
                direction={isMdOrLarger ? 'left' : 'bottom'}
                open={open}
                onClose={() => setOpen(false)}
                modalName=""
                trigger={''}
                component={() => (
                    <ModalAddToCart
                        {...cart}
                        productInstanceId={productId}
                        setOpen={setOpen}
                    />
                )}
            />
        </>
    )
}
