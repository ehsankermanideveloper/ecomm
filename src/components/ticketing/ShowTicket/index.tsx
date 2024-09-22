import {
    AuthorTypeEnum,
    useMessages,
} from '@/queries/ticketing/useTicketingData'

import { useEffect, useRef, type FC } from 'react'

import Input from './Input'
import ShowTextMessage from './ShowTextMessage'
import { cn } from '@/lib/utils'
import { useTicketId } from '../lib/useTicketId'

interface ShowTicketProps {
    className?: string
}

const ShowTicket: FC<ShowTicketProps> = ({ className }) => {
    const layoutRef = useRef<HTMLDivElement>(null)
    const { ticketId } = useTicketId()
    const { messages } = useMessages(ticketId)

    useEffect(() => {
        if (layoutRef?.current) {
            layoutRef.current?.scrollIntoView({ behavior: 'smooth' })
        }
    }, [messages])

    return (
        <div
            className={cn(
                'flex h-[70vh] flex-col justify-between gap-1',
                className
            )}
        >
            <div
                ref={layoutRef}
                className="h-full justify-end gap-1 overflow-y-scroll px-3"
            >
                {messages &&
                    messages.map((message) => (
                        <ShowTextMessage
                            date={message?.createdAt}
                            files={message?.files}
                            className="my-1"
                            key={message?.id}
                            message={message?.message}
                            isMyMessage={
                                message.authorType === AuthorTypeEnum.SUPPORTER
                            }
                        />
                    ))}
            </div>

            <div className="sticky bottom-0 w-full">
                <Input className="flex w-full flex-row items-center justify-between gap-2 p-2" />
            </div>
        </div>
    )
}

export default ShowTicket
