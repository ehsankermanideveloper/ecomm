'use client'
import { hideModal, selectModalState } from '@/redux/modal/modalSlice'
import type { FC } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CustomModal from '../modals/CustomModal'

interface ShowModalWithReduxProps {}

const ShowModalWithRedux: FC<ShowModalWithReduxProps> = ({}) => {
    const { component, isVisible } = useSelector(selectModalState)
    const dispatch = useDispatch()

    if (component && isVisible)
        return (
            <CustomModal
                className="z-[61] h-full w-full p-0 lg:h-fit lg:w-fit"
                modalName=""
                trigger={''}
                open={isVisible}
                component={component}
                onClose={() => dispatch(hideModal())}
            />
        )
    return null
}
export default ShowModalWithRedux
