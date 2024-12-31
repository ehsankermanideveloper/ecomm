'use client'
import React from 'react'

export default function Tickets() {
    const UserTicketsList = React.lazy(
        () => import('@/components/ticketing/userTicketList')
    )
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <UserTicketsList />
        </React.Suspense>
    )
}
