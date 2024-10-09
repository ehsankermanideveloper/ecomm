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
import MobileLayout from './MobileLayout'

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
            <MobileLayout className="lg:hidden h-full" />

            <div className=" h-[70vh]  hidden lg:flex">
                <ResizablePanelGroup
                    direction="horizontal"
                    className="h-full w-full rounded-lg border md:min-w-[450px]"
                >
                    <ResizablePanel defaultSize={30}>
                        <TicketsList />
                    </ResizablePanel>
                    <ResizableHandle />
                    <ResizablePanel
                        defaultSize={70}
                        className="rounded-md border-2 border-black"
                    >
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
                            <ResizablePanel
                                defaultSize={90}
                                className="relative"
                            >
                                {ticketId ? (
                                    <ShowTicket className="overflow-y-auto" />
                                ) : (
                                    <span className="flex w-full flex-row items-center justify-center text-gray-400">
                                        select ticket
                                    </span>
                                )}
                            </ResizablePanel>
                        </ResizablePanelGroup>
                    </ResizablePanel>
                </ResizablePanelGroup>
            </div>
        </>
    )
}
export default AdminTicketsList
