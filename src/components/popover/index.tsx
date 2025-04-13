'use client'
import React, { useEffect, useState } from 'react'
import { Popover } from '../ui/popover'
import { Children } from '@/_types'
import { usePathname } from '@/navigation'

export default function PopoverCustom({ children }: Children) {
    const params = usePathname()
    const [isOpen, setIsOpen] = useState<boolean | undefined>(false)

    useEffect(() => {
        if (isOpen) {
            const timeOutId = setTimeout(() => {
                setIsOpen(false)
            }, 5000)

            return () => clearTimeout(timeOutId)
        }
    }, [isOpen])

    useEffect(() => {
        if (params) setIsOpen(false)
    }, [params])

    return (
        <Popover open={isOpen} onOpenChange={(e) => setIsOpen(e)}>
            {children}
        </Popover>
    )
}
