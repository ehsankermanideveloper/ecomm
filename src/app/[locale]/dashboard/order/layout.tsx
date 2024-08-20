import { Children } from '@/_types'
import OrderHeader from '@/components/dashboard/order/header'

export default function OrderLayout({ children }: Children) {
    return (
        <div className="rounded-2xl bg-white px-6 py-7">
            <OrderHeader />
            {children}
        </div>
    )
}
