import type { FC } from 'react'
import SortBy from '../../SortBy'
import Filters from './Filters'
import { cn } from '@/lib/utils'

interface indexProps {
    className?: string
}

const RowFilterSection: FC<indexProps> = ({ className }) => {
    return (
        <div className={cn('flex w-full flex-row justify-between', className)}>
            <Filters />

            <SortBy />
        </div>
    )
}
export default RowFilterSection
