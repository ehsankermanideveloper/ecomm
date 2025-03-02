'use client'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { useTicketingData } from '@/queries/ticketing/useTicketingData'
import { useTranslations } from 'next-intl'
import { useState, type FC } from 'react'
import { useTicketId } from '../lib/useTicketId'
import SearchBox from '../searchBox'
import TicketItem from './TicketItem'

interface TicketsListProps {}

const TicketsList: FC<TicketsListProps> = ({}) => {
    const t = useTranslations()
    const [searchText, setSearchText] = useState<string>()
    const { tickets } = useTicketingData(searchText)
    const { ticketId } = useTicketId()

    const result = tickets?.result

    return (
        <div className="flex h-full flex-col gap-3 lg:px-4">
            <SearchBox onChange={setSearchText} />
            <div className="h-full rounded-md border-none lg:overflow-y-scroll lg:border-2">
                {result && result.length === 0 && (
                    <span className="flex w-full flex-row items-center justify-center text-gray-400">
                        {t('ticket-not')}
                    </span>
                )}
                {result &&
                    result.map((ticket) => (
                        <Link
                            key={ticket?.id}
                            // @ts-expect-error
                            href={`/dashboard/tickets/${ticket?.id}`}
                        >
                            <TicketItem
                                data={ticket}
                                className={cn(
                                    ticket.id === ticketId
                                        ? 'bg-primary-200'
                                        : ''
                                )}
                            />
                        </Link>
                    ))}
            </div>
        </div>
    )
}
export default TicketsList
