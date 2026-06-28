'use client'
import { cn } from '@/lib/utils'
import { ArrowDown2, ArrowUp2 } from 'iconsax-react'
import { ReactNode, useState, type FC } from 'react'

interface CollapsibleLayoutItemProps {
    name?: string
    open?: boolean
    fieldName?: string
    children: ReactNode
}

const CollapsibleLayoutItem: FC<CollapsibleLayoutItemProps> = ({
    name = '',
    children = '',
    open: openState,
}) => {
    const [open, setOpen] = useState<boolean>(openState || false)

    const handelClick = () => setOpen(!open)
    return (
        <fieldset
            className={cn(
                'flex w-full flex-col gap-0 border-b text-[#292D32] transition delay-150 duration-1000 last:border-none'
            )}
        >
            <legend
                className="flex w-full cursor-pointer flex-row items-center justify-between py-4"
                onClick={handelClick}
            >
                {name}
                {open ? <ArrowUp2 size="1rem" /> : <ArrowDown2 size="1rem" />}
            </legend>
            <div className={cn('w-full', open ? 'flex pb-4' : 'hidden')}>
                {children}
            </div>
        </fieldset>
    )
}
export default CollapsibleLayoutItem
