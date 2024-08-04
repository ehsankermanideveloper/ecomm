'use client'
import useFilterQuery from '@/hooks/useFilterQuery'
import { cn } from '@/lib/utils'
import { ArrowDown2, ArrowUp2 } from 'iconsax-react'
import { ReactNode, useEffect, useState, type FC } from 'react'

interface CollapsibleLayoutItemProps {
    name?: string
    open?: boolean
    fieldName?: string
    children: ReactNode
}

const CollapsibleLayoutItem: FC<CollapsibleLayoutItemProps> = ({
    name = '',
    children = '',
    fieldName = '',
    open: openState,
}) => {
    const { filters } = useFilterQuery()

    const [open, setOpen] = useState<boolean>(false)

    useEffect(() => {
        console.log({ filters }, fieldName)
        if (
            filters.attributes.filter((item) => item.f === fieldName).length >
                0 ||
            openState
        )
            setOpen(true)
    }, [filters])

    const handelClick = () => setOpen(!open)
    return (
        <div
            className={cn(
                'flex w-full flex-col gap-6 text-[#292D32] transition delay-150 duration-1000'
            )}
        >
            <span
                className="flex cursor-pointer flex-row items-center justify-between"
                onClick={handelClick}
            >
                {name}
                {open ? <ArrowUp2 size={16} /> : <ArrowDown2 size={16} />}
            </span>
            <div className={cn('hidden w-full', open && 'flex')}>
                {children}
            </div>
        </div>
    )
}
export default CollapsibleLayoutItem
