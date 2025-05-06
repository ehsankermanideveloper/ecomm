import { cn } from '@/lib/utils'
import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Ticket } from '@/queries/ticketing/useTicketingData'
import { Response } from '@/queries/types'
import { useQuery } from '@tanstack/react-query'
import type { FC } from 'react'
import { useTicketId } from '../lib/useTicketId'
import ShowTicketRef from '../showTicketRef'

interface UserInfoProps {
    className?: string
}

const UserInfo: FC<UserInfoProps> = ({ className }) => {
    const { ticketId } = useTicketId()
    const { data } = useQuery({
        queryKey: ['ticket', ticketId],
        queryFn: async (): Promise<Response<Ticket>> => {
            const response = await fetchWithAuth(`/v1/ticket/${ticketId}`)
            return await response.json()
        },
    })

    return (
        <div
            className={cn(
                'flex w-full flex-col items-start justify-start gap-2 lg:flex-row lg:items-center lg:gap-5 lg:px-2',
                className
            )}
        >
            <span className="text-xs font-semibold text-black lg:text-xl">
                {data?.result?.title}
            </span>

            <ShowTicketRef ticket={data?.result} className="w-fit" />
        </div>
    )
}
export default UserInfo
