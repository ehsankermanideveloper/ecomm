'use client'

import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CartData } from '@/redux/cart/cartSlice'
import { useTranslations } from 'next-intl'

import useResponsive from '@/lib/useResponsive'
import { useCartActions } from '@/queries/cart/useCart'
import {
    BoxTick,
    Danger,
    DiscountShape,
    Location,
    ShoppingCart,
    Truck,
} from 'iconsax-react'

import type { FC, MouseEvent, ReactNode } from 'react'
import { useState } from 'react'
import CartStatusChangesModalHost from '../cartStatusChangesModal/CartStatusChangesModalHost'
import DiscountCart from '../address/components/DiscountCart'
import PaymentNotice from './components/PaymentNotice'
import DiscountPriveiw from './components/DiscountPriveiw'
import { StepKey } from './Cart'

interface OrderSummaryProps {
    className?: string
    url?: string
    submit?: boolean
    disabledButton?: boolean
    onClickHandle?: () => void
    summary?: CartData['summary']
    isLoading?: boolean
    step: StepKey
}

const OrderSummary: FC<OrderSummaryProps> = ({
    className,
    url,
    submit = false,
    disabledButton = false,
    onClickHandle,
    summary,
    isLoading = false,
    step,
}) => {
    const t = useTranslations()
    const translateCheckout = useTranslations()

    const { isDesktop } = useResponsive()
    const { cart } = useCartActions()
    const [changesModalOpen, setChangesModalOpen] = useState(false)

    const hasCartChanges =
        (cart?.cartItems?.filter(
            (item) => item?.statusBanners && item.statusBanners.length > 0
        ).length ?? 0) > 0

    const handleButtonClick = (event: MouseEvent<HTMLButtonElement>) => {
        if (step === StepKey.payment && hasCartChanges) {
            event.preventDefault()
            setChangesModalOpen(true)
            return
        }
        onClickHandle?.()
    }

    const shipmentAndHandling = summary?.shipmentAndHandling
    const subTotal = summary?.subTotal
    const total = summary?.total
    const vat = summary?.vat
    const vatPercent = summary?.vatPercent

    const Field = ({
        name,
        value,
    }: {
        name: string
        value: string | number | ReactNode
    }) => (
        <span className="flex w-full flex-row items-center justify-between text-sm font-semibold text-grayscale-700">
            {name}
            <span className="font-semibold text-grayscale-950">{value}</span>
        </span>
    )
    const Total = ({
        value,
        className,
    }: {
        value: number | string | ReactNode
        className?: string
    }) => (
        <span
            className={cn(
                'mt-10 flex w-full flex-row items-center justify-between text-lg font-normal text-success-600',
                className
            )}
        >
            {t('total-payable')}
            <span className="text-lg font-semibold text-success-600">
                {value}
            </span>
        </span>
    )

    const ButtonText = (step: StepKey): { text: string; icon: ReactNode } => {
        switch (step) {
            case StepKey.cart:
                return {
                    text: t('Proceed-to-Checkout'),
                    icon: <ShoppingCart />,
                }
            case StepKey.address:
                return {
                    text: t('Confirm-Shipping-Address'),
                    icon: <Location />,
                }

            case StepKey.delivery:
                return { text: t('Confirm-Delivery-Method'), icon: <Truck /> }
            case StepKey.payment:
                return { text: t('Place-Your-Order'), icon: <BoxTick /> }
            default:
                return {
                    text: t('Proceed-to-Checkout'),
                    icon: <ShoppingCart />,
                }
        }
    }
    const ActionButton = ({
        className,
        step,
    }: {
        className?: string
        step: StepKey
    }) => {
        return (
            <div className="flex w-full flex-col justify-start gap-1">
                <Button
                    loading={isLoading}
                    type={submit ? 'submit' : 'button'}
                    name="checkout"
                    disabled={
                        disabledButton ||
                        isLoading ||
                        !cart?.setting?.canPlaceOrder
                    }
                    className={cn(
                        'flex w-full flex-row justify-center gap-4 rounded-[0.75rem] py-6 text-base font-semibold lg:h-fit lg:text-lg',
                        className
                    )}
                    onClick={handleButtonClick}
                >
                    <span>{ButtonText(step)?.icon}</span>
                    <span>{ButtonText(step)?.text}</span>
                </Button>
                {!cart?.setting?.canPlaceOrder && (
                    <span className="flex flex-row items-start justify-start gap-1 text-[10px] text-error-600 lg:text-xs">
                        <Danger
                            color="#ef233c"
                            size={'1rem'}
                            className="mb-1"
                        />
                        {cart?.setting?.errors?.map((message) => (
                            <span key={message}>{message}</span>
                        ))}
                    </span>
                )}
            </div>
        )
    }

    return (
        <>
            <CartStatusChangesModalHost
                open={changesModalOpen}
                onOpenChange={setChangesModalOpen}
            />
            <div
                className={cn(
                    'flex h-fit w-full flex-col items-center justify-start gap-10 rounded-2xl bg-[#F5F5F7] px-4 pb-6 pt-6 lg:max-w-[26.875rem] lg:rounded-2xl lg:bg-grayscale-50',
                    className
                )}
            >
                <p className="w-full text-xl font-bold text-grayscale-950">
                    {t('order-summary')}
                </p>

                <DiscountCart />

                <section className="flex w-full flex-col items-center justify-start gap-4">
                    <Field
                        name={t('total-sum')}
                        value={
                            <ShowPrice data-testid="total" price={subTotal} />
                        }
                    />
                    {(cart?.summary?.discount?.fixed?.value as number) > 0 && (
                        <DiscountPriveiw {...cart} />
                    )}

                    <Field
                        name={
                            !!vatPercent?.fixed?.value
                                ? `${t('vat')}(${vatPercent?.fixed?.value}%)`
                                : `${t('vat')}`
                        }
                        value={<ShowPrice data-testid="vat" price={vat} />}
                    />
                    <Field
                        name={translateCheckout('price-shipping')}
                        value={
                            shipmentAndHandling?.fixed?.value !== 0 ? (
                                <ShowPrice
                                    data-testid="shipping-price"
                                    price={shipmentAndHandling}
                                />
                            ) : (
                                t('free')
                            )
                        }
                    />

                    <Total
                        value={<ShowPrice data-testid="total" price={total} />}
                    />
                </section>

                {isDesktop && (
                    <ActionButton step={step} className="flex py-3" />
                )}

                {(cart?.summary?.discount?.fixed?.value as number) > 0 && (
                    <p className="-mt-3 flex w-full items-center gap-1 text-sm font-semibold text-grayscale-950">
                        <DiscountShape size={20} />
                        {t('discount-profit', {
                            price:
                                cart?.summary?.discount?.fixed?.value +
                                ' ' +
                                cart?.summary?.discount?.fixed?.currency
                                    ?.symbol,
                        })}
                    </p>
                )}
            </div>
            {!isDesktop && <PaymentNotice />}
            <div
                className={cn(
                    'fixed bottom-20 left-0 right-0 flex flex-row items-center justify-center gap-2 bg-white p-4 shadow lg:hidden',
                    step && step !== 'cart' && 'bottom-0'
                )}
            >
                <Total
                    className="m-0 flex-col items-start justify-start"
                    value={`${total?.fixed?.currency?.symbol}${total?.fixed?.value}`}
                />
                <ActionButton step={step} />
            </div>
        </>
    )
}
export default OrderSummary
