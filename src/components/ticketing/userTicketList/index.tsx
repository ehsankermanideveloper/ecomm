'use client'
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
import Input from '../ShowTicket/Input'
import Modal2 from '@/components/modals/modal2'
import UploadFileComponent from '../ShowTicket/UploadFileComponent'
import { AttachSquare } from 'iconsax-react'
import { useTranslations } from 'next-intl'

interface AdminTicketsListProps {}

const AdminTicketsList: FC<AdminTicketsListProps> = ({}) => {
    const t = useTranslations()
    const { tickets } = useTicketingData()
    const { ticketId } = useTicketId()

  

    const result = tickets?.result

    if (!result || result?.length === 0)
        return (
            <span className="flex w-full flex-row items-center justify-center text-gray-400">
                {t('ticket-not')}
            </span>
        )
    return (
        <>
            <MobileLayout className="h-full lg:hidden" />

            <div className="hidden h-[70vh] lg:flex" >
                <ResizablePanelGroup
                    direction="horizontal"
                    className="h-full w-full rounded-lg  md:min-w-[450px]"
                >
                    <ResizablePanel defaultSize={30}>
                        <TicketsList />
                    </ResizablePanel>
                    <ResizableHandle />
                    <ResizablePanel
                        defaultSize={70}
                        className="rounded-md border-2 border-grayscale-300"
                    >
                        <ResizablePanelGroup direction="vertical">
                            <ResizablePanel
                                defaultSize={10}
                                className="flex h-full flex-col items-center justify-center bg-primary-100"
                            >
                                {ticketId ? (
                                    <UserInfo />
                                ) : (
                                    <span className="flex w-full flex-row items-center justify-center text-gray-400">
                                        {t('ticket-select')}
                                    </span>
                                )}
                            </ResizablePanel>
                            <ResizableHandle />
                            {ticketId && (
                                <ResizablePanel
                                    defaultSize={90}
                                    className="flex flex-col gap-5 px-0"
                                >
                                    <ShowTicket className="h-full px-4" />
                                    <div className="sticky  border-t py-2 border-grayscale-300 flex w-full flex-row px-4" style={{direction:'ltr'}}>
                                        <Input className="flex w-full flex-row items-center justify-between gap-2" />
                                        <Modal2
                                            className="h-fit w-full max-w-[500px]"
                                            component={UploadFileComponent}
                                            modalName="send Photo"
                                            trigger={
                                                <button>
                                                    <AttachSquare
                                                        size="50"
                                                        color="#FF8A65"
                                                    />
                                                </button>
                                            }
                                        />
                                    </div>
                                </ResizablePanel>
                            )}
                        </ResizablePanelGroup>
                    </ResizablePanel>
                </ResizablePanelGroup>
            </div>
        </>
    )
}
export default AdminTicketsList
