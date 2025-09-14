import { cn } from '@/lib/utils'
import { useCartActions } from '@/queries/cart/useCart'

type PaymentNotice = {
    className?: string
}
export default function PaymentNotice({ className }: PaymentNotice) {
    const { cart } = useCartActions()
    return (
        <div
            className={cn(
                'flex flex-col gap-2 rounded-xl border border-dashed border-grayscale-200 p-2 text-[10px] text-grayscale-600',
                className
            )}
        >
            {cart?.setting?.paymentMethodMessages?.map((message) => (
                <p key={message}>{message}</p>
            ))}
        </div>
    )
}
