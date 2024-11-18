'use client'
import Modal2 from '@/components/modals/modal2'
import { cn } from '@/lib/utils'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { useTranslations } from 'next-intl'
import type { FC, ReactNode } from 'react'
import CreateTicketForm from './CreateTicketForm'

interface indexProps {
    handleClose?: () => void
    title?: string
    refId?: string
    refType?: TicketTypeEnum
    refSubject?: ReactNode | string
    trigger: ReactNode | string
    className?: string
}

const CreateTicket: FC<indexProps> = ({
    title,
    handleClose,
    refId,
    refSubject,
    refType,
    trigger,
    className,
}) => {
    const t = useTranslations()
    const Component = ({ handleClose }: { handleClose?: () => void }) => {
        return (
            <CreateTicketForm
                title={title}
                refSubject={refSubject}
                handleClose={handleClose}
                refId={refId}
                refType={refType}
            />
        )
    }

    return (
        <Modal2
            className={cn('h-auto max-w-[500px]', className)}
            trigger={trigger}
            onClose={handleClose}
            component={Component}
            modalName={t('createTicket')}
            authCheck
        />
    )
}
export default CreateTicket
