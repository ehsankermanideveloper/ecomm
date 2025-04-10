'use client'
import dynamic from 'next/dynamic'

export default function Tickets() {
    const UserTicketsList = dynamic(
        () => import('@/components/ticketing/userTicketList')
    )
    return <UserTicketsList />
}
