'use client'

import { redirect } from 'next/navigation'

export default function Order({ params }: { params: { locale: string } }) {
    
    redirect(`/${params?.locale}/dashboard/order/1`)
}
