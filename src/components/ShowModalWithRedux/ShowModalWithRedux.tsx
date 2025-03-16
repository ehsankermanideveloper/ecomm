'use client'
import {
    selectModalState,
    showModal,
    hideModal,
} from '@/redux/modal/modalSlice'
import type { FC } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CustomModal from '../modals/CustomModal'
import EditEmail from '../dashboard/CustomerProfile/component/editEmail'

interface ShowModalWithReduxProps {}

const ShowModalWithRedux: FC<ShowModalWithReduxProps> = ({}) => {
    const { component, isVisible } = useSelector(selectModalState)
    const dispatch = useDispatch()

    if (component && isVisible)
        return (
            <>
                <CustomModal
                    className="h-fit w-fit"
                    modalName=""
                    trigger={''}
                    open={isVisible}
                    component={component}
                    onClose={() => dispatch(hideModal())}
                />
            </>
        )
    return null
}
export default ShowModalWithRedux
