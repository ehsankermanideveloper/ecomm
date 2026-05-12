import { forwardRef } from 'react'
import Image from '@/components/image'
import Modal2 from '@/components/modals/modal2'
import { cn } from '@/lib/utils'
import { MessageFile } from '@/queries/ticketing/useTicketingData'
import { format } from 'date-fns'
import { Clock, ProfileCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import ShowDateAndTime from '@/components/ShowDateAndTime'

interface ShowTextMessageProps {
    name?: string
    isMyMessage?: boolean
    message: string
    date: string
    className?: string
    files?: MessageFile[]
    id: string
}

const ShowTextMessage = forwardRef<HTMLDivElement, ShowTextMessageProps>(
    ({ isMyMessage, date, message, className, files, name, id }, ref) => {
        const t = useTranslations()

        return (
            <div
                id={id}
                ref={ref}
                className={cn(
                    'flex w-[95%] gap-1',
                    className,
                    isMyMessage
                        ? 'me-5 ms-3 flex-row justify-start'
                        : 'me-5 ms-5 flex-row-reverse justify-start'
                )}
            >
                <ProfileCircle size={'2rem'} color="#000" className="mt-8" />

                <div className="flex w-fit flex-col">
                    <span
                        className={cn(
                            'flex w-full flex-row items-center gap-1 py-2 text-xs',
                            isMyMessage
                                ? 'justify-end text-primary-600'
                                : 'justify-start text-gray-950'
                        )}
                    >
                        <Clock className="h-4 w-4" />
                        <ShowDateAndTime date={date} showDate showTime />
                    </span>
                    <span
                        className={cn(
                            'flex w-fit min-w-40 flex-row flex-wrap rounded-xl p-2 px-4',
                            isMyMessage
                                ? 'bg-primary-600 text-white rounded-bs-none'
                                : 'bg-grayscale-100 text-grayscale-950 rounded-be-none'
                        )}
                    >
                        <div className="flex flex-col">
                            <div className="mb-2 whitespace-pre-wrap text-xs font-normal leading-5 text-grayscale-100">
                                {isMyMessage ? (
                                    name
                                ) : (
                                    <span className="text-grayscale-500">
                                        {t('support-team')}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-row flex-wrap gap-2">
                                {files?.map((file) => (
                                    <Modal2
                                        key={file?.fileId}
                                        trigger={
                                            <button key={file?.fileId}>
                                                 <Image
                   loading="lazy"
                                                    alt=""
                                                    priority={false}
                                                    width={190}
                                                    height={190}
                                                    className="h-20 w-20 rounded-md"
                                                    src={file?.url}
                                                />
                                            </button>
                                        }
                                        component={
                                             <Image
                   loading="lazy"
                                                alt=""
                                                width={1000}
                                                priority={false}
                                                height={1000}
                                                src={file?.url}
                                            />
                                        }
                                        modalName="pic"
                                    />
                                ))}
                            </div>
                            <div className="max-w-max whitespace-pre-wrap break-words break-all">
                                {message}
                            </div>
                        </div>
                    </span>
                </div>
            </div>
        )
    }
)

ShowTextMessage.displayName = 'ShowTextMessage'

export default ShowTextMessage
