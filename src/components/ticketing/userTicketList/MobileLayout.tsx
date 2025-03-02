'use client'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { type FC } from 'react'
import { useTicketId } from '../lib/useTicketId'
import TicketsList from '../showTicketsListUser'

interface MobileLayoutProps {
    className?: string
}

const MobileLayout: FC<MobileLayoutProps> = ({ className }) => {
    const t = useTranslations()
    const { ticketId } = useTicketId()

    return <TicketsList />
}
export default MobileLayout
