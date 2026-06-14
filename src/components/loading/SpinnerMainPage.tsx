'use client'
import { selectIsLoading } from '@/redux/loading/loadingSlice'
import { selectModalState } from '@/redux/modal/modalSlice'
import type { FC } from 'react'
import { useSelector } from 'react-redux'
import Loading from './Loading'

interface SpinnerMainPageProps {
    open?: boolean
}

const SpinnerMainPage: FC<SpinnerMainPageProps> = ({ open = false }) => {
    const isLoading = useSelector(selectIsLoading)
    const { isVisible, component } = useSelector(selectModalState)

    const authModalOpen = isVisible && component === 'auth'

    if (authModalOpen) return null

    if (isLoading || open) return <Loading />
    return null
}
export default SpinnerMainPage
