import { cn } from '@/lib/utils'
import React from 'react'
import Loading from '../loading/Loading'
import useGetCaptcha from './useGetCaptcha'

interface CaptchaProps {
    uid?: string
    className?: string
}

const ShowCaptcha = ({ uid, className }: CaptchaProps) => {
    const { data, loading } = useGetCaptcha(uid)

    if (loading)
        return (
            <div
                className={cn(
                    'flex h-14 w-[150px] flex-row items-center justify-center rounded-[8px] border border-gray-300 p-2',
                    className
                )}
            >
               ......
            </div>
        )
    if (data)
        return (
            <div
                className={cn(
                    'flex h-14 w-[150px] flex-row items-center justify-center rounded-[8px] border border-gray-300 p-2',
                    className
                )}
                dangerouslySetInnerHTML={{ __html: data }}
            />
        )
}
export default ShowCaptcha
