import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CartData } from '@/redux/cart/cartSlice'
import { useTranslations } from 'next-intl'

import type { FC, ReactNode } from 'react'
import DiscountCart from '../address/components/DiscountCart'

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

    const discount = summary?.discount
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

    const commonButtonClasses =
        'float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg'

    const ActionButton = ({ className }: { className?: string }) => (
        <Button
            type="submit"
            name="checkout"
            disabled={disabledButton || isLoading}
            className={cn(commonButtonClasses, className)}
            onClick={onClickHandle}
        >
            {isLoading ? (
                <span className="flex items-center justify-center gap-1.5">
                    <svg
                        className="ms-2 h-5 w-5 animate-spin text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v8h-8z"
                        />
                    </svg>
                    {t('loading')}
                </span>
            ) : (
                translateCheckout.rich('continue-checkout', {
                    span: (chunks) => (
                        <span className="mx-1 hidden lg:inline">{chunks}</span>
                    ),
                })
            )}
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
                            !!shipmentAndHandling ? (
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

                <ActionButton className="mb-4 hidden lg:inline-block" />
            </div>
            <div className="sticky bottom-20 flex flex-row items-center justify-center gap-2 bg-white p-2 lg:hidden">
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
