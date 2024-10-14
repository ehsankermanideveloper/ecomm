import type { FC, ReactNode } from 'react'
import SortBy from '../../SortBy'
// import Filters from './Filters'
import { cn } from '@/lib/utils'

interface indexProps {
    className?: string
    children?: ReactNode
}

const RowFilterSection: FC<indexProps> = ({ className, children }) => {
    return (
        <div className={cn('flex w-full flex-row justify-between', className)}>
            {children}
            {/* <Filters /> */}

            <SortBy />
        </div>
    )
}
export default RowFilterSection
