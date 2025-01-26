'use client'
import {
    AuthorTypeEnum,
    useMessages,
} from '@/queries/ticketing/useTicketingData'

import { useEffect, useRef, type FC } from 'react'

import { cn } from '@/lib/utils'
import { showNameOfUser } from '../lib/showNameOfUser'
import { useTicketId } from '../lib/useTicketId'
import ShowTextMessage from './ShowTextMessage'
import useUserData from '@/queries/user/useUserData'

interface ShowTicketProps {
    className?: string
}

const ShowTicket: FC<ShowTicketProps> = ({ className }) => {
    const { user:userData } = useUserData()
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
            ref={layoutRef}
            className={cn('w-full overflow-y-scroll', className)}
        >
            {messages &&
                messages.map((message) => (
                    <ShowTextMessage
                        name={showNameOfUser(userData?.user)}
                        date={message?.createdAt}
                        files={message?.files}
                        className="my-1"
                        key={message?.id}
                        message={message?.message}
                        isMyMessage={message.authorType === AuthorTypeEnum.USER}
                    />
                ))}
        </div>
    )
}

export default ShowTicket
