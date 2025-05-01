'use client'

import { OrderTabEnum } from '@/queries/order/useOrderCount'
import { redirect } from 'next/navigation'

export default function Order({ params }: { params: { locale: string } }) {
    redirect(`/${params?.locale}/dashboard/order/${OrderTabEnum.PENDING}`)
}
