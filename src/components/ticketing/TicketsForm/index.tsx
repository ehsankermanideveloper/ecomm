import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import type { FC, ReactNode } from 'react'
import CreateTicketForm from './CreateTicketForm'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'

interface indexProps {
    handleClose?: () => void
    refId?: string
    refType?: TicketTypeEnum
    trigger: ReactNode | string
}

const CreateTicket: FC<indexProps> = ({
    handleClose,
    refId,
    refType,
    trigger,
}) => {
    const Component = ({ handleClose }: { handleClose?: () => void }) => {
        return (
            <CreateTicketForm
                handleClose={handleClose}
                refId={refId}
                refType={refType}
            />
        )
    }

    return (
        <Modal2
            className="h-auto max-w-[500px]"
            trigger={trigger}
            onClose={handleClose}
            component={Component}
            modalName="Create Ticket"
        />
    )
}
export default CreateTicket
