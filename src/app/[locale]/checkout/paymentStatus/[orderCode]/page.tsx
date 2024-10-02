'use client'
import PaymentStatus from '@/components/checkout/placeOrder/paymentStatus'
import { redirect } from '@/navigation'

export default function Page({ params }: { params: { orderCode: string } }) {
    const orderCode = params?.orderCode
    if (orderCode) return <PaymentStatus />

    redirect('/')
}
