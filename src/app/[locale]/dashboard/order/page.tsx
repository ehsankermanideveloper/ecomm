'use client'

import { redirect } from 'next/navigation'

export default function Order({ params }: { params: { locale: string } }) {
    console.log({ params })
    redirect(`/${params?.locale}/dashboard/order/1`)
}
