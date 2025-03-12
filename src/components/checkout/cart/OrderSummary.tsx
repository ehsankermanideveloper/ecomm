'use client'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useRouter } from '@/navigation'
import { selectCart } from '@/redux/cart/cartSlice'
import { useTranslations } from 'next-intl'

import type { FC, ReactNode } from 'react'
import { useSelector } from 'react-redux'

interface OrderSummaryProps {
    className?: string
    url?: string
    submit?: boolean
    disabledButton?: boolean
    onClickHandle?: () => void
}

const OrderSummary: FC<OrderSummaryProps> = ({
    className,
    url,
    submit = false,
    disabledButton = false,
    onClickHandle,
}) => {
    const router = useRouter()
    const t = useTranslations()
    const translateCheckout = useTranslations()
    const cartData = useSelector(selectCart)
    const cart = cartData?.cart

    const discount = cart?.summary?.discount
    const shipmentAndHandling = cart?.summary?.shipmentAndHandling
    const subTotal = cart?.summary?.subTotal
    const total = cart?.summary?.total
    const vat = cart?.summary?.vat
    const vatPercent = cart?.summary?.vatPercent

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

    // const handleBtn = () => {
    //     if (!submit) {
    //         router?.push({
    //             pathname: '/cart',
    //             query: { ...step },
    //         })
    //     }
    // }
    const commonButtonClasses =
        'float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg'

    const ActionButton = ({ className }: { className?: string }) => (
        <Button
            type="submit"
            name="checkout"
            disabled={disabledButton}
            className={cn(commonButtonClasses, className)}
            onClick={onClickHandle}
        >
            {translateCheckout.rich('continue-checkout', {
                span: (chunks) => (
                    <span className="mx-1 hidden lg:inline">{chunks}</span>
                ),
            })}
            {/* <span className="mx-1 hidden lg:inline">Continue to </span>
            Checkout */}
        </Button>
    )
    return (
        <>
            <div
                className={cn(
                    'flex h-fit w-full flex-col items-start justify-start gap-10 rounded-2xl bg-[#F5F5F7] px-4 pb-4 pt-6 lg:max-w-[26.875rem] lg:rounded-2xl lg:bg-grayscale-50',
                    className
                )}
            >
                <span className="text-2xl font-bold text-grayscale-950">
                    {t('order-summary')}
                </span>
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
                            <ShowPrice
                                data-testid="discount"
                                price={discount}
                            />
                        }
                    />
                    <Field
                        name={
                            !!vatPercent?.fixed?.value
                                ? `${t('vat')}(${vatPercent?.fixed?.value}%)`
                                : `${t('vat')}`
                        }
                        value={
                            !!vatPercent?.fixed?.value ? (
                                <ShowPrice data-testid="vat" price={vat} />
                            ) : (
                                t('free')
                            )
                        }
                    />
                    <Field
                        name={translateCheckout('price-shipping')}
                        value={
                            <ShowPrice
                                data-testid="shipping-price"
                                price={shipmentAndHandling}
                            />
                        }
                    />

                    <Total
                        value={<ShowPrice data-testid="total" price={total} />}
                    />
                </section>

                <ActionButton className="mb-4 hidden lg:inline-block" />
            </div>
            <div className="sticky bottom-24 flex flex-row items-center justify-center gap-2 bg-white p-2 lg:hidden">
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
