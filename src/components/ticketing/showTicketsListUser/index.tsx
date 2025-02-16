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
    const [status, setStatus] = useState([])
    const { tickets } = useTicketingData()
    const { ticketId } = useTicketId()

    const result = tickets?.result

    // const selectTypeOfTickets = () => {
    //     const handleSelectStatus = (value: string) => {
    //         if (value === 'all') setStatus([])
    //         else if (value === 'OPEN')
    //             setStatus([
    //                 TicketStatusEnum.IN_PROGRESS,
    //                 TicketStatusEnum.RESPOND,
    //             ])
    //         else setStatus([value])
    //     }

    //     const isSelected = (value?: TicketStatusEnum) => status[0] === value

    //     return (
    //         <div className="flex flex-row items-center justify-start gap-4 pt-3 ">
    //             <p
    //                 className={cn(
    //                     'cursor-pointer text-base font-semibold underline',
    //                     isSelected() ? 'text-blue-500' : 'text-black'
    //                 )}
    //                 onClick={() => handleSelectStatus('all')}
    //             >
    //                 all
    //             </p>

    //             <p
    //                 className={cn(
    //                     'cursor-pointer text-base font-semibold underline',
    //                     isSelected(TicketStatusEnum.NEW)
    //                         ? 'text-blue-500'
    //                         : 'text-black'
    //                 )}
    //                 onClick={() => handleSelectStatus(TicketStatusEnum.NEW)}
    //             >
    //                 new
    //             </p>

    //             <p
    //                 className={cn(
    //                     'cursor-pointer text-base font-semibold underline',
    //                     isSelected(TicketStatusEnum.CLOSED)
    //                         ? 'text-blue-500'
    //                         : 'text-black'
    //                 )}
    //                 onClick={() => handleSelectStatus(TicketStatusEnum.CLOSED)}
    //             >
    //                 closed
    //             </p>
    //             <p
    //                 onClick={() => handleSelectStatus('OPEN')}
    //                 className={cn(
    //                     'cursor-pointer text-base font-semibold underline',
    //                     isSelected(TicketStatusEnum.IN_PROGRESS)
    //                         ? 'text-blue-500'
    //                         : 'text-black'
    //                 )}
    //             >
    //                 open
    //             </p>
    //         </div>
    //     )
    // }

    return (
        <div className="flex h-full flex-col gap-3 px-4">
            <SearchBox  />
            {/* {selectTypeOfTickets()} */}
            <div className="h-full overflow-y-scroll rounded-md border-none border-black lg:border-2">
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
