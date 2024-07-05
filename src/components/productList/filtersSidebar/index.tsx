import { cn } from '@/lib/utils'
import { Fragment, type FC } from 'react'
import { FilterItem } from './types'
import ShowFilterItem from './components/showFilterItem'
import CollapsibleLayoutItem from './components/CollapsibleLayoutItem'

interface FilterSidebarProps {
    filters: FilterItem[]
    className?: string
}

const FilterSidebar: FC<FilterSidebarProps> = ({ className, filters }) => {
    const isFirst = (index: number) => (index === 0 ? true : false)
    return (
        <ul
            className={cn('flex w-[310px] flex-col rounded-2xl p-6', className)}
        >
            {filters.map((filter, index) => (
                <Fragment key={filter.id}>
                    {!isFirst(index) && (
                        <div className="my-4 h-[1px] w-full bg-[#E0E0E0]" />
                    )}
                    <li key={filter.id} className="">
                        <CollapsibleLayoutItem item={filter}>
                            <ShowFilterItem data={filter} key={filter.name} />
                        </CollapsibleLayoutItem>
                    </li>
                </Fragment>
            ))}
        </ul>
    )
}
export default FilterSidebar
