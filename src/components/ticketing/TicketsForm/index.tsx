import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import type { FC, ReactNode } from 'react'
import CreateTicketForm from './CreateTicketForm'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { cn } from '@/lib/utils'

interface indexProps {
    handleClose?: () => void
    refId?: string
    refType?: TicketTypeEnum
    refSubject?: ReactNode | string
    trigger: ReactNode | string
    className?: string
}

const CreateTicket: FC<indexProps> = ({
    handleClose,
    refId,
    refSubject,
    refType,
    trigger,
    className,
}) => {
    const Component = ({ handleClose }: { handleClose?: () => void }) => {
        return (
            <CreateTicketForm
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
            modalName="Create Ticket"
        />
    )
}
export default CreateTicket
