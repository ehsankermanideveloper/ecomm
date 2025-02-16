'use client'
import React, { Suspense } from 'react'

export default function Tickets() {
    const UserTicketsList = React.lazy(
        () => import('@/components/ticketing/userTicketList')
    )
    return (
        <Suspense>
            <UserTicketsList />
        </Suspense>
    )
}
