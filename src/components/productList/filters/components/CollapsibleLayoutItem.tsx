'use client'
import { ArrowDown2, ArrowUp2 } from 'iconsax-react'
import { ReactNode, useState, type FC } from 'react'
import { Attribute } from '../types'
import { cn } from '@/lib/utils'

interface CollapsibleLayoutItemProps {
    name?: string
    children: ReactNode
}

const CollapsibleLayoutItem: FC<CollapsibleLayoutItemProps> = ({
    name,
    children,
}) => {
    const [open, setOpen] = useState<boolean>(false)

    const handelClick = () => setOpen(!open)
    return (
        <div
            className={cn(
                'flex flex-col w-full gap-6 text-[#292D32] transition delay-150 duration-1000'
            )}
        >
            <span
                className="flex cursor-pointer flex-row items-center justify-between"
                onClick={handelClick}
            >
                {name}
                {open ? <ArrowUp2 size={16} /> : <ArrowDown2 size={16} />}
            </span>
            {open && children}
        </div>
    )
}
export default CollapsibleLayoutItem
