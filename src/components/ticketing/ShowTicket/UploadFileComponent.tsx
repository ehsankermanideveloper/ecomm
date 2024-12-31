'use client'
import { UploadImage } from '@/components/form'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import {
    CreateMessageRequestType,
    useMessages,
} from '@/queries/ticketing/useTicketingData'

import { useTranslations } from 'next-intl'
import { useEffect, useState, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useTicketId } from '../lib/useTicketId'
import { FileType } from '@/components/form/uploadImage/type'

interface UploadFileComponentProps {
    handleClose?: () => void
    className?: string
}

const UploadFileComponent: FC<UploadFileComponentProps> = ({
    className,
    handleClose,
}) => {
    const t = useTranslations()
    const [fileIds, setFileIds] = useState<FileType[]>([])
    const { register, reset, handleSubmit } =
        useForm<CreateMessageRequestType>()
    const { ticketId } = useTicketId()

    const { createMessage } = useMessages(ticketId)

    const onSubmit: SubmitHandler<CreateMessageRequestType> = (data) => {
        createMessage.mutate({
            fileIds: fileIds?.map((file) => file?.id) ?? [],
            message: data?.message,
        })
    }

    useEffect(() => {
        if (createMessage?.isSuccess) {
            reset()
            if (handleClose) handleClose()
        }
    }, [createMessage?.isSuccess])

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn('flex flex-col gap-5', className)}
        >
            <UploadImage label={t('photo-send')} filesID={setFileIds} />
            <Textarea
                className="bg-white"
                rows={6}
                {...register('message', {
                    required: t('message-required'),
                })}
                placeholder={t('message-type')}
            />
            <Button
                className="w-full"
                disabled={createMessage?.isPending}
                type="submit"
            >
                {t('send')}
            </Button>
        </form>
    )
}
export default UploadFileComponent
