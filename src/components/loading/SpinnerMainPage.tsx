'use client'
import { selectIsLoading } from '@/redux/loading/loadingSlice'
import type { FC } from 'react'
import { useSelector } from 'react-redux'

interface SpinnerMainPageProps {}

const SpinnerMainPage: FC<SpinnerMainPageProps> = ({}) => {
    const isLoading = useSelector(selectIsLoading)

    if (isLoading)
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-500/40">
                <div className="h-[20vh] w-[20vh] animate-spin rounded-full border-t-8 border-blue-500"></div>
            </div>
        )
    return null
}
export default SpinnerMainPage
