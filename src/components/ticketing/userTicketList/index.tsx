import type { FC } from 'react'
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from '../../ui/resizable'
import ShowTicket from '../ShowTicket'

import { useTicketingData } from '@/queries/ticketing/useTicketingData'
import { useTicketId } from '../lib/useTicketId'
import TicketsList from '../showTicketsListUser'
import UserInfo from '../userInfo'

interface AdminTicketsListProps {}

const AdminTicketsList: FC<AdminTicketsListProps> = ({}) => {
    const { tickets } = useTicketingData()
    const { ticketId } = useTicketId()

    const result = tickets?.result

    if (!result || result?.length === 0)
        return (
            <span className="flex w-full flex-row items-center justify-center text-gray-400">
                not find any ticket
            </span>
        )

    return (
        <>
            <ResizablePanelGroup
                direction="horizontal"
                className="max-h-[70vh] w-full rounded-lg border md:min-w-[450px]"
            >
                <ResizablePanel defaultSize={30}>
                    <TicketsList />
                </ResizablePanel>
                <ResizableHandle />
                <ResizablePanel defaultSize={85} className='border-2 border-black rounded-md'>
                    <ResizablePanelGroup direction="vertical">
                        <ResizablePanel
                            defaultSize={10}
                            className="bg-primary-100"
                        >
                            {ticketId ? (
                                <UserInfo />
                            ) : (
                                <span className="flex w-full flex-row items-center justify-center text-gray-400">
                                    select ticket
                                </span>
                            )}
                        </ResizablePanel>
                        <ResizableHandle />
                        <ResizablePanel defaultSize={93} className="relative">
                            {ticketId ? (
                                <ShowTicket className="h-full w-full overflow-y-auto" />
                            ) : (
                                <span className="flex w-full flex-row items-center justify-center text-gray-400">
                                    select ticket
                                </span>
                            )}
                        </ResizablePanel>
                    </ResizablePanelGroup>
                </ResizablePanel>
            </ResizablePanelGroup>
        </>
    )
}
export default AdminTicketsList
