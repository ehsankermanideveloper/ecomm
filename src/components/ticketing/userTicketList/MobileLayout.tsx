import type { FC } from 'react'
import BackButtonMobile from '../../mobileLayout/BackButtonMobile'
import ShowTitlePageMobile from '../../mobileLayout/ShowTitlePageMobile'
import { cn } from '@/lib/utils'
import TicketsList from '../showTicketsListUser'
import { useTicketId } from '../lib/useTicketId'
import ShowTicket from '../ShowTicket'
import UserInfo from '../userInfo'

interface MobileLayoutProps {
    className?: string
}

const MobileLayout: FC<MobileLayoutProps> = ({ className }) => {
    const { ticketId } = useTicketId()

    if (ticketId)
        return (
            <div className={cn('', className)}>
                <div className="flex flex-row gap-2 items-center justify-between px-4 py-6">
                    <BackButtonMobile className='w-16' />
                    <ShowTitlePageMobile className="text-xl w-full h-12 rounded-2xl font-semibold leading-7 text-gray-950  bg-grayscale-100 px-2">
                        <UserInfo className="flex flex-row justify-start gap-5 w-full" />
                    </ShowTitlePageMobile>
                    <div />
                </div>

                <ShowTicket />
            </div>
        )
    return (
        <div className={cn('h-full flex flex-col justify-start', className)}>
            <div className="flex flex-row items-center justify-between px-4 py-6">
                <BackButtonMobile />
                <ShowTitlePageMobile className="text-xl font-semibold leading-7 text-gray-950">
                    Tickets
                </ShowTitlePageMobile>
                <div />
            </div>

            <TicketsList />
        </div>
    )
}
export default MobileLayout
