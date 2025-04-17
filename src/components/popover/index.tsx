'use client'
import { usePathname } from '@/navigation'
import { ReactNode, useEffect, useState } from 'react'
import { Popover } from '../ui/popover'

export default function PopoverCustom({
    children,
    timeout,
}: {
    children: ReactNode
    timeout?: number
}) {
    const params = usePathname()
    const [isOpen, setIsOpen] = useState<boolean | undefined>(false)

    useEffect(() => {
        if (isOpen && timeout) {
            const timeOutId = setTimeout(() => {
                setIsOpen(false)
            }, timeout)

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
