'use client'
import { hideModal, selectModalState } from '@/redux/modal/modalSlice'
import type { FC } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CustomModal from '../modals/CustomModal'

interface ShowModalWithReduxProps {}

const ShowModalWithRedux: FC<ShowModalWithReduxProps> = ({}) => {
    const { component, isVisible, onCloseRedirectUrl } =
        useSelector(selectModalState)
    const dispatch = useDispatch()

    const handleClose = () => {
        dispatch(hideModal())
    }

    if (component && isVisible)
        return (
            <CustomModal
                className="z-[61] h-full w-full p-0 lg:h-fit lg:w-fit"
                modalName=""
                trigger={''}
                onCloseUrl={onCloseRedirectUrl}
                open={isVisible}
                component={component}
                onClose={handleClose}
            />
        )
    return null
}
export default ShowModalWithRedux
