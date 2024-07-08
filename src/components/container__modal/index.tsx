'use client'
import { Children } from '@/_types'
import { cn } from '@/lib/utils'
import React, { Dispatch, ReactNode, SetStateAction, useRef } from 'react'
import { useOnClickOutside } from 'usehooks-ts'

type Props = {
    title: ReactNode
    status: boolean
    setStatus: Dispatch<SetStateAction<boolean>>
    className?: string
} & Children

export default function ContainerModal({
    title,
    status,
    setStatus,
    children,
    className,
}: Props) {
    const ref = useRef(null)

    const handleClose = () => {
        setStatus(false)
    }

    useOnClickOutside(ref, handleClose)
    return (
        status && (
            <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/40">
                <div
                    className={cn(
                        'w-full max-w-sm overflow-hidden rounded-2xl bg-white',
                        className
                    )}
                    ref={ref}
                >
                    <div className="flex items-center border-b border-[#DDDDDD] px-4 py-2">
                        {title}
                        <button
                            className="ms-auto rotate-45 text-2xl"
                            onClick={handleClose}
                        >
                            +
                        </button>
                    </div>
                    {children}
                </div>
            </div>
        )
    )
}
