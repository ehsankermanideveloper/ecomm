import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Ticket } from '@/queries/ticketing/useTicketingData'
import { Response } from '@/queries/types'
import { useQuery } from '@tanstack/react-query'
import { ProfileCircle } from 'iconsax-react'
import type { FC } from 'react'
import { showNameOfUser } from '../lib/showNameOfUser'
import { useTicketId } from '../lib/useTicketId'
import { cn } from '@/lib/utils'
import ShowTicketRef from '../showTicketRef'

interface UserInfoProps {
    className?: string
}

const UserInfo: FC<UserInfoProps> = ({ className }) => {
    const { ticketId } = useTicketId()
    const { data } = useQuery({
        queryKey: ['ticket', ticketId],
        queryFn: async (): Promise<Response<Ticket>> => {
            const response = await fetchWithAuth(`/ticket/${ticketId}`)
            return await response.json()
        },
    })

    return (
        <div
            className={cn(
                'flex flex-row items-center justify-start gap-10',
                className
            )}
        >
            <div className={cn('flex flex-row items-center gap-2 p-2')}>
                <div className="flex flex-col">
                    <span className="text-xl font-semibold text-black">
                        {data?.result?.title}
                    </span>
                </div>
            </div>
            <ShowTicketRef ticket={data?.result} className="w-fit" />
        </div>
    )
}
export default UserInfo
