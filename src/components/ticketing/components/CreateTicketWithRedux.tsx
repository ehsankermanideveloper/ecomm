'use client'
import { hideTicket, selectTicketState,showTicket } from '@/redux/ticket/ticketSlice'
import type { FC } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import CustomModal from '@/components/modals/CustomModal'
import CreateTicketForm from '../TicketsForm/CreateTicketForm'
import { useTranslations } from 'next-intl'

interface CreateTicketWithReduxProps {}

const CreateTicketWithRedux: FC<CreateTicketWithReduxProps> = ({}) => {
    const t = useTranslations()
    const { isVisible, refType, refId, refSubject, title } =
        useSelector(selectTicketState)
    const dispatch = useDispatch()

    const handleClose = () => {
        dispatch(hideTicket())
    }

    if (isVisible)
        return (
            <CustomModal
                className="z-[61] pb-10"
                modalName={t('createTicket')}
                trigger={''}
                open={isVisible}
                component={(props) => (
                    <CreateTicketForm
                        title={title}
                        refSubject={refSubject}
                        handleClose={props.handleClose}
                        refId={refId}
                        refType={refType}
                    />
                )}
                onClose={handleClose}
            />
        )
    return null
}
export default CreateTicketWithRedux
