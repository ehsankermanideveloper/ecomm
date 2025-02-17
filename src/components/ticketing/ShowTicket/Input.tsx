'use client'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import {
    CreateMessageRequestType,
    useMessages,
    useTicketingData,
} from '@/queries/ticketing/useTicketingData'

import { Send } from 'iconsax-react'
import { useEffect, type FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useTicketId } from '../lib/useTicketId'
import { Direction } from 'react-toastify/dist/utils'
import { useTranslations } from 'next-intl'
import useLocale from '@/hooks/useLocale'

interface InputProps {
    onSuccess?: () => void
    className?: string
}

const Input: FC<InputProps> = ({ onSuccess, className }) => {
    const {
        register,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateMessageRequestType>()
    const { ticketId } = useTicketId()
    const t = useTranslations()
    const { locale } = useLocale()

    const { createMessage } = useMessages(ticketId)

    const onSubmit: SubmitHandler<CreateMessageRequestType> = (data) => {
        createMessage.mutate(data)
    }

    useEffect(() => {
        if (createMessage?.isSuccess) {
            reset()
            if (onSuccess) onSuccess()
        }
    }, [createMessage?.isSuccess])

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={cn('', className)}>
            <Textarea
                style={{ direction: locale?.direction }}
                className="bg-white"
                {...register('message', {
                    required: 'Message is required',
                })}
                placeholder={t('message-placeholder')}
            />
            <Button disabled={createMessage?.isPending} type="submit">
                <Send />
            </Button>
        </form>
    )
}
export default Input
