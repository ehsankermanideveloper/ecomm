import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import Link from 'next/link'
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
    const Total = ({ value }: { value: string }) => (
        <span className="mt-10 flex w-full flex-row items-center justify-between text-lg font-normal text-[#A5A5A5]">
            Total
            <span className="text-xl font-bold text-[#000]">{value}</span>
        </span>
    )

    return (
        <div
            className={cn(
                'flex h-fit w-full flex-col items-start justify-start gap-10 rounded-3xl px-4 pb-4 pt-6 shadow-sm',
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

            <Link href={url} className="hidden w-full lg:inline-block">
                <Button className="float-right h-fit w-full rounded-[12px] bg-[#3570DB] px-7 py-4 text-lg font-semibold text-[#fff]">
                    <span className="hidden lg:inline">Continue to</span>
                    Checkout
                </Button>
            </Link>
        </div>
    )
}
export default OrderSummary
