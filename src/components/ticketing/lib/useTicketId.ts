'use client'
import { useParams } from 'next/navigation'

export const useTicketId = () => {
    const { slug } = useParams()

    const ticketId: string = typeof slug === 'string' ? slug : slug?.[0]
    return { ticketId }
}
