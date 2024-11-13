'use client'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { selectCart } from '@/redux/cart/cartSlice'

import type { FC, ReactNode } from 'react'
import { useSelector } from 'react-redux'

interface OrderSummaryProps {
    className?: string
    url: string
    submit?: boolean
    disabledButton?: boolean
}

const OrderSummary: FC<OrderSummaryProps> = ({
    className,
    url,
    submit = false,
    disabledButton = false,
}) => {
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
        <span className="flex w-full flex-row items-center justify-between text-lg font-normal text-[#A5A5A5]">
            {name}
            <span className="font-medium text-[#000]">{value}</span>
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
                'mt-10 flex w-full flex-row items-center justify-between text-lg font-normal text-[#A5A5A5]',
                className
            )}
        >
            Total
            <span className="text-xl font-bold text-[#000]">{value}</span>
        </span>
    )
    const ActionButton = ({ className }: { className?: string }) =>
        submit ? (
            <Button
                type="submit"
                disabled={disabledButton || cart?.cartItems?.length === 0}
                className={cn(
                    'float-right h-12 w-full rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg',
                    className
                )}
            >
                <span className="mx-1 hidden lg:inline">Continue to </span>
                Checkout
            </Button>
        ) : (
            <Link
                // @ts-expect-error
                href={
                    disabledButton || cart?.cartItems?.length === 0 ? '#' : url
                }
                className={cn('h-12 w-full', className)}
            >
                <Button
                    type="button"
                    disabled={disabledButton || cart?.cartItems?.length === 0}
                    className="float-right h-full w-full rounded-[0.75rem] bg-primary-600 px-3 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg"
                >
                    <span className="mx-1 hidden lg:inline">Continue to </span>
                    Checkout
                </Button>
            </Link>
        )
    return (
        <>
            <div
                className={cn(
                    'flex h-fit w-full flex-col items-start justify-start gap-10 rounded-3xl bg-[#F5F5F7] px-4 pb-4 pt-6 shadow-sm lg:bg-white',
                    className
                )}
            >
                <span className="text-2xl font-bold text-[#212121]">
                    Order summary
                </span>
                <section className="flex w-full flex-col items-center justify-start gap-4">
                    <Field
                        name="Subtotal"
                        value={<ShowPrice price={subTotal} />}
                    />
                    <Field
                        name="Discount"
                        value={<ShowPrice price={discount} />}
                    />
                    <Field
                        name={`VAT(${vatPercent?.fixed?.value}%)`}
                        value={<ShowPrice price={vat} />}
                    />
                    <Field
                        name="Shipping And Handing"
                        value={<ShowPrice price={shipmentAndHandling} />}
                    />

                    <Total value={<ShowPrice price={total} />} />
                </section>

                <ActionButton className="mb-4 hidden lg:inline-block" />
            </div>
            <div className="sticky bottom-24 flex flex-row items-center justify-center gap-2 bg-white lg:hidden">
                <Total
                    className="m-0 flex-col items-start justify-start"
                    value={`${total?.fixed?.currency?.symbol}${total?.fixed?.value}`}
                />
                <ActionButton className="" />
            </div>
        </>
    )
}
export default OrderSummary
