'use client'
import { redirect } from '@/navigation'
import { useParams } from 'next/navigation'

export default function Order() {
    const { locale } = useParams()
    redirect({ href: '/dashboard/order/current', locale: locale as string })
}
