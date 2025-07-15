import { cn } from '@/lib/utils'
import { useMessages } from '@/queries/ticketing/useTicketingData'
import useUserData from '@/queries/user/useUserData'
import { useEffect, useRef, type FC } from 'react'
import { useTicketId } from '../lib/useTicketId'
import ShowTextMessage from './ShowTextMessage'
import { Button } from '@/components/ui/button'
import { useInView } from 'react-intersection-observer'

interface ShowTicketProps {
    className?: string
}

const ShowTicket: FC<ShowTicketProps> = ({ className }) => {
    const { user: userData } = useUserData()
    const { ticketId } = useTicketId()
    const { messages } = useMessages(ticketId)

    const { ref, inView } = useInView()

    useEffect(() => {
        if (inView && messages?.fetchNextPage) {
            messages?.fetchNextPage()
        }
    }, [messages?.fetchNextPage, inView])

    const messageContainerRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        if (messageContainerRef.current) {
            messageContainerRef.current.scrollTo({
                top: messageContainerRef.current.scrollHeight,
                behavior: 'smooth',
            })
        }
    }, [])

    return (
        <div
            ref={messageContainerRef}
            id="messageLayout"
            className={cn(
                'flex h-[100vh] w-full flex-col justify-between gap-1',
                className
            )}
        >
            <div
                ref={messageContainerRef}
                className="jus flex h-full flex-col-reverse gap-1 overflow-y-auto bg-white px-3"
            >
                {messages?.data?.pages &&
                    messages.data?.pages?.map((page) => {
                        return page?.result?.map((message) => (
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
                        ))
                    })}
                {messages?.hasNextPage && (
                    <Button
                        variant="ghost"
                        className="mx-auto"
                        ref={ref}
                        onClick={() => messages?.fetchNextPage()}
                    >
                        {`Load-more...`}
                    </Button>
                )}
            </div>
        </div>
    )
}

export default ShowTicket
