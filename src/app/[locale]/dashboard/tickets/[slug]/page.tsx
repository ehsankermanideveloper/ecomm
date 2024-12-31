'use client'
import React from 'react'

export default function Tickets() {
    const UserTicketsList = React.lazy(
        () => import('@/components/ticketing/userTicketList')
    )
    return <UserTicketsList />
}
