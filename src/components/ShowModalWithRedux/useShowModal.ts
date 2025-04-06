'use client'
import { showModal, hideModal as hide } from '@/redux/modal/modalSlice'
import { ReactNode } from 'react'
import { useDispatch } from 'react-redux'

const useShowModal = () => {
    const dispatch = useDispatch()

    const setModal = (modal: ReactNode) => dispatch(showModal(modal))
    const hideModal = () => dispatch(hide())

    return { setModal, hideModal }
}

export default useShowModal
