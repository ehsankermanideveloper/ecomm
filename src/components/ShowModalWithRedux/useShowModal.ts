'use client'
import {
    hideModal as hide,
    ModalState,
    showModal,
} from '@/redux/modal/modalSlice'
import { useDispatch } from 'react-redux'

const useShowModal = () => {
    const dispatch = useDispatch()

    const setModal = (
        component: ModalState['component'],
        onCloseRedirectUrl?: ModalState['onCloseRedirectUrl']
    ) => dispatch(showModal({ component, onCloseRedirectUrl }))
    const hideModal = () => dispatch(hide())

    return { setModal, hideModal }
}

export default useShowModal
