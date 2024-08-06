import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'


import type { FC } from 'react'

interface OrderSummaryProps {
    className?: string
    url: string
}

const OrderSummary: FC<OrderSummaryProps> = ({ className, url }) => {
    const Field = ({ name, value }: { name: string; value: string }) => (
        <span className="flex w-full flex-row items-center justify-between text-lg font-normal text-[#A5A5A5]">
            {name}
            <span className="font-medium text-[#000]">{value}</span>
        </span>
    )
    const Total = ({
        value,
        className,
    }: {
        value: string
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
    const ActionButton = ({ className }: { className?: string }) => (
        <Link href={url} className={cn('w-full', className)}>
            <Button className="float-right h-12 w-full rounded-[12px] bg-[#3570DB] px-3 py-5 text-base font-semibold text-[#fff] lg:h-fit lg:px-7 lg:py-4 lg:text-lg">
                <span className="hidden lg:inline">Continue to</span>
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
                    <Field name="Subtotal" value="$2,198.00" />
                    <Field name="Discount" value="-$100.00" />
                    <Field name="VAT(25%)" value="$419.60" />
                    <Field name="Shipping And Handing" value="Free" />
                    <Total value="$2,500.60" />
                </section>

                <ActionButton className="hidden lg:inline-block" />
            </div>
            <div className="sticky bottom-24 flex flex-row items-center justify-center gap-2 bg-white lg:hidden">
                <Total
                    className="m-0 flex-col items-start justify-start"
                    value="$2,500.60"
                />
                <ActionButton />
            </div>
        </>
    )
}
export default OrderSummary
