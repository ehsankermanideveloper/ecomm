import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CartData } from '@/redux/cart/cartSlice'
import { useTranslations } from 'next-intl'

import type { FC, ReactNode } from 'react'
import DiscountCart from '../address/components/DiscountCart'
import { useParams } from 'next/navigation'
import { BoxTick, Danger, Location, ShoppingCart, Truck } from 'iconsax-react'
import PaymentNotice from './components/PaymentNotice'
import useResponsive from '@/lib/useResponsive'
import { cartData } from './data'
import { useCartActions } from '@/queries/cart/useCart'

interface OrderSummaryProps {
    className?: string
    url?: string
    submit?: boolean
    disabledButton?: boolean
    onClickHandle?: () => void
    summary?: CartData['summary']
    isLoading?: boolean
}

const OrderSummary: FC<OrderSummaryProps> = ({
    className,
    url,
    submit = false,
    disabledButton = false,
    onClickHandle,
    summary,
    isLoading = false,
}) => {
    const t = useTranslations()
    const translateCheckout = useTranslations()
    const { step } = useParams()
    const { isDesktop } = useResponsive()
    const discount = summary?.discount
    const shipmentAndHandling = summary?.shipmentAndHandling
    const subTotal = summary?.subTotal
    const total = summary?.total
    const vat = summary?.vat
    const vatPercent = summary?.vatPercent
    const { cart } = useCartActions()

    const Field = ({
        name,
        value,
    }: {
        name: string
        value: string | number | ReactNode
    }) => (
        <span className="flex w-full flex-row items-center justify-between text-lg font-normal text-grayscale-700">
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
            {t('total')}
            <span className="text-xl font-semibold text-success-600">
                {value}
            </span>
        </span>
    )

    const ButtonText = (step: string): { text: string; icon: ReactNode } => {
        switch (step) {
            case 'cart':
                return {
                    text: t('Proceed-to-Checkout'),
                    icon: <ShoppingCart />,
                }
            case 'address':
                return {
                    text: t('Confirm-Shipping-Address'),
                    icon: <Location />,
                }

            case 'delivery':
                return { text: t('Confirm-Delivery-Method'), icon: <Truck /> }
            case 'payment':
                return { text: t('Place-Your-Order'), icon: <BoxTick /> }
            default:
                return {
                    text: t('Proceed-to-Checkout'),
                    icon: <ShoppingCart />,
                }
        }
    }
    const ActionButton = ({ className }: { className?: string }) => {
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
                    onClick={onClickHandle}
                >
                    <span>{ButtonText(step as string)?.icon}</span>
                    <span>{ButtonText(step as string)?.text}</span>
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
            <div
                className={cn(
                    'flex h-fit w-full flex-col items-center justify-start gap-10 rounded-2xl bg-[#F5F5F7] px-4 pb-4 pt-6 lg:max-w-[26.875rem] lg:rounded-2xl lg:bg-grayscale-50',
                    className
                )}
            >
                <span className="text-xl font-bold text-grayscale-950">
                    {t('order-summary')}
                </span>

                <DiscountCart />

                <section className="flex w-full flex-col items-center justify-start gap-4">
                    <Field
                        name={t('subtotal')}
                        value={
                            <ShowPrice
                                data-testid="subtotal"
                                price={subTotal}
                            />
                        }
                    />
                    <Field
                        name={t('discount')}
                        value={
                            discount?.fixed?.value === 0 ? (
                                t('discount-no')
                            ) : (
                                <ShowPrice
                                    data-testid="discount"
                                    price={discount}
                                />
                            )
                        }
                    />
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

                <ActionButton className="mb-4 hidden py-3 lg:flex" />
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
                <ActionButton />
            </div>
        </>
    )
}
export default OrderSummary
