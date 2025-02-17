import { cn } from '@/lib/utils'
import { TicketList } from '@/queries/ticketing/useTicketingData'
import { ProfileCircle } from 'iconsax-react'
import type { FC } from 'react'
import { showNameOfUser } from '../lib/showNameOfUser'

interface TicketItemProps {
    className?: string
    data?: TicketList
}

const TicketItem: FC<TicketItemProps> = ({ className, data }) => {
    return (
        <div
            className={cn(
                'flex w-full cursor-pointer flex-row gap-2 p-2',
                className
            )}
        >
            <ProfileCircle size={'2rem'} color="#000" />
            <div className="flex flex-col">
                <span className="text-base font-semibold text-black">
                    {showNameOfUser(data?.creator)}
                </span>
                <span className="text-xs font-normal text-black/50">
                    {data?.title}
                </span>
            </div>
        </div>
    )
}
export default TicketItem
