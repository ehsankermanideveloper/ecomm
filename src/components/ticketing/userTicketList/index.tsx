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
        return <span className="text-gray-400 flex flex-row items-center justify-center w-full ">not find any ticket</span>
    
    return (
        <>
            <ResizablePanelGroup
                direction="horizontal"
                className="w-full max-h-[70vh] rounded-lg border md:min-w-[450px]"
            >
                <ResizablePanel defaultSize={15}>
                    <TicketsList />
                </ResizablePanel>
                <ResizableHandle />
                <ResizablePanel defaultSize={85}>
                    <ResizablePanelGroup direction="vertical">
                        <ResizablePanel
                            defaultSize={7}
                            className="bg-primary-100"
                        >
                            {ticketId ? <UserInfo /> : 'select ticket'}
                        </ResizablePanel>
                        <ResizableHandle />
                        <ResizablePanel defaultSize={93} className="relative">
                            {ticketId ? (
                                <ShowTicket className="h-full w-full overflow-y-auto" />
                            ) : (
                                'select ticket'
                            )}
                        </ResizablePanel>
                    </ResizablePanelGroup>
                </ResizablePanel>
            </ResizablePanelGroup>
        </>
    )
}
export default AdminTicketsList
