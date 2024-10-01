import { Fragment, type FC } from 'react'
import TicketItem from './TicketItem'
import { useTicketingData } from '@/queries/ticketing/useTicketingData'
import { useTicketId } from '../lib/useTicketId'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'

interface TicketsListProps {}

const TicketsList: FC<TicketsListProps> = ({}) => {
    const { tickets } = useTicketingData()
    const { ticketId } = useTicketId()

    const result = tickets?.result

    if (!result || result?.length === 0)
        return <span className="text-gray-400">not find any ticket</span>

    return (
        <Fragment>
            {result &&
                result.map((ticket) => (
                    <Link
                        key={ticket?.id}
                        href={`/dashboard/tickets/${ticket?.id}`}
                    >
                        <TicketItem
                            data={ticket}
                            className={cn(
                                ticket.id === ticketId ? 'bg-primary-200' : ''
                            )}
                        />
                    </Link>
                ))}
        </Fragment>
    )
}
export default TicketsList
