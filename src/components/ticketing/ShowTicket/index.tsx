import {
    AuthorTypeEnum,
    useMessages,
} from '@/queries/ticketing/useTicketingData'

import { useEffect, useRef, type FC } from 'react'

import Input from './Input'
import ShowTextMessage from './ShowTextMessage'
import { cn } from '@/lib/utils'
import { useTicketId } from '../lib/useTicketId'
import UploadFileComponent from './UploadFileComponent'
import Modal2 from '@/components/modals/modal2'
import { AttachSquare } from 'iconsax-react'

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
                'flex h-[70vh] flex-col justify-between gap-1 ',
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

            <div className="sticky bottom-0 w-full flex flex-row">
        <Input className="flex flex-row justify-between w-full gap-2 items-center p-2" />
        <Modal2
        className="max-w-[500px] w-full h-fit"
          component={UploadFileComponent}
          modalName="send Photo"
          trigger={
            <button>
              <AttachSquare size="50" color="#FF8A65" />
            </button>
          }
        />
      </div>
        </div>
    )
}

export default ShowTicket
