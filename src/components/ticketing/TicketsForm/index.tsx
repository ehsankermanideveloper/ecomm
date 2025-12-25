'use client'
import Modal2 from '@/components/modals/modal2'
import { cn } from '@/lib/utils'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { useTranslations } from 'next-intl'
import type { FC, ReactNode } from 'react'
import CreateTicketForm from './CreateTicketForm'
import { useAppSelector } from '@/redux/store'
import { selectAuth } from '@/redux/auth/authSlice'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import { AuthModal } from '@/components/auth/AuthModal'
import CustomModal from '@/components/modals/CustomModal'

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
    const { setModal } = useShowModal()
    const authData = useAppSelector(selectAuth)
    const user = authData?.user
    if (!user) return <div onClick={() => setModal('auth')}>{trigger}</div>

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
        <CustomModal
            modalName={t('createTicket')}
            className={cn(
                'h-[100%] lg:h-fit w-full overflow-y-auto lg:max-w-lg',
                className
            )}
            trigger={trigger}
            onClose={handleClose}
            component={Component}
        />
    )
}
export default CreateTicket
