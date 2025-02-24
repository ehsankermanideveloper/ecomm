import React, { useEffect, useState } from 'react'
import { Popover } from '../ui/popover'
import { Children } from '@/_types'

export default function PopoverCustom({ children }: Children) {
    const [isOpen, setIsOpen] = useState<boolean>(false)

    useEffect(() => {
        if (isOpen) {
            const timeOutId = setTimeout(() => {
                setIsOpen(false)
            }, 5000)

            return () => clearTimeout(timeOutId)
        }
    }, [isOpen])

    return (
        <Popover open={isOpen} onOpenChange={(e) => setIsOpen(e)}>
            {children}
        </Popover>
    )
}
