'use client'
import { ArrowDown2, ArrowUp2 } from 'iconsax-react'
import { ReactNode, useState, type FC } from 'react'
import { FilterItem } from '../types'
import { cn } from '@/lib/utils'

interface CollapsibleLayoutItemProps {
    item: FilterItem
    children: ReactNode
}

const CollapsibleLayoutItem: FC<CollapsibleLayoutItemProps> = ({
    item,
    children,
}) => {
    const [open, setOpen] = useState<boolean>(false)

    const handelClick = () => setOpen(!open)
    return (
        <div className={cn("flex flex-col gap-6 text-[#292D32] transition delay-150 duration-1000 ")}>
            <span
                className="flex cursor-pointer flex-row justify-between items-center"
                onClick={handelClick}
            >
                {item?.name}
                {open ? <ArrowUp2 size={16} /> : <ArrowDown2 size={16} />}
            </span>
            {open && children}
        </div>
    )
}
export default CollapsibleLayoutItem
