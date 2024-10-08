import Image from '@/components/image'
import Modal2 from '@/components/modals/modal2'
import { cn } from '@/lib/utils'
import { MessageFile } from '@/queries/ticketing/useTicketingData'
import { format } from 'date-fns'
import { type FC } from 'react'

interface ShowTextMessageProps {
    isMyMessage?: boolean
    message: string
    date: string
    className?: string
    files?: MessageFile[]
}

const ShowTextMessage: FC<ShowTextMessageProps> = ({
    isMyMessage,
    date,
    message,
    className,
    files,
}) => {
    console.log({ files })
    return (
        <div
            className={cn(
                'flex w-full flex-col',
                isMyMessage ? 'justify-start' : 'justify-end',
                className
            )}
        >
            <span className="text-xs text-gray-600">
                {format(new Date(date), 'dd / MMM / yyyy-hh:mm')}
            </span>
            <span
                className={cn(
                    'flex w-fit flex-row flex-wrap rounded-xl p-2',
                    isMyMessage
                        ? 'bg-primary-600 text-white'
                        : 'bg-grayscale-100 text-grayscale-950'
                )}
            >
                <div className="flex flex-col">
                    <div className="">
                        {files?.map((file) => (
                            <Modal2
                                key={file?.fileId}
                                trigger={
                                    <button key={file?.fileId}>
                                        <Image
                                            alt=""
                                            width={190}
                                            height={190}
                                            className="w-48"
                                            src={file?.url}
                                        />
                                    </button>
                                }
                                component={
                                    <Image
                                        alt=""
                                        width={1000}
                                        height={1000}
                                        src={file?.url}
                                    />
                                }
                                modalName="pic"
                            />
                        ))}
                    </div>
                    <div className="whitespace-pre-wrap">{message}</div>
                </div>
            </span>
        </div>
    )
}

export default ShowTextMessage
