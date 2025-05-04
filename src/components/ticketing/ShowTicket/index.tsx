import { useEffect, useRef, type FC } from 'react'
import { cn } from '@/lib/utils'
import { useMessages } from '@/queries/ticketing/useTicketingData'
import { useTicketId } from '../lib/useTicketId'
import ShowTextMessage from './ShowTextMessage'
import useUserData from '@/queries/user/useUserData'

interface ShowTicketProps {
    className?: string
}

const ShowTicket: FC<ShowTicketProps> = ({ className }) => {
    const { user: userData } = useUserData()
    const { ticketId } = useTicketId()
    const { messages } = useMessages(ticketId)
    const messageEndRef = useRef<HTMLDivElement | null>(null)
    const messageContainerRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        if (messageContainerRef.current) {
            messageContainerRef.current.scrollTo({
                top: messageContainerRef.current.scrollHeight,
                behavior: 'smooth',
            })
        }
    }, [messages?.length])

    return (
        <div
            ref={messageContainerRef}
            id="messageLayout"
            className={cn(
                'h-[500px] w-full overflow-y-auto overflow-x-hidden',
                className
            )}
        >
            {messages &&
                messages.map((message) => (
                    <ShowTextMessage
                        name={userData?.user?.firstName}
                        date={message?.createdAt}
                        files={message?.files}
                        className="my-1"
                        key={message?.id}
                        id={message?.id}
                        message={message?.message}
                        isMyMessage={message.authorType === 'USER'}
                    />
                ))}
            <div ref={messageEndRef} />
        </div>
    )
}

export default ShowTicket
