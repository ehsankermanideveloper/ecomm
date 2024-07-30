import { cn } from '@/lib/utils'
import { Fragment, type FC } from 'react'
import ShowFilterItem from './components/showFilterItem'
import CollapsibleLayoutItem from './components/CollapsibleLayoutItem'
import { Filters } from './types'
import PriceRangSlider from './components/priceRangSlider'

interface FilterSidebarProps {
    filters: Filters
    className?: string
}
const FilterSidebar: FC<FilterSidebarProps> = ({ className, filters }) => {
    console.log({ filters })
    const isFirst = (index: number) => (index === 0 ? true : false)
    return (
        <ul className={cn('flex w-full flex-col rounded-2xl p-6', className)}>
            {filters.priceRange && (
                <li key={'filter'} className="w-full">
                    <CollapsibleLayoutItem name="Price">
                        <PriceRangSlider
                            data={{ max: 1000, min: 100 }}
                            className={className}
                        />
                    </CollapsibleLayoutItem>
                </li>
            )}
            <div className="my-4 h-[1px] w-full bg-[#E0E0E0]" />
            {/* {filters.brands && <Checkbox data={data} className={className} />} */}
            <div className="my-4 h-[1px] w-full bg-[#E0E0E0]" />
            {filters?.attributes.map((attribute, index) => (
                <Fragment key={attribute?.id}>
                    {!isFirst(index) && (
                        <div className="my-4 h-[1px] w-full bg-[#E0E0E0]" />
                    )}
                    <li key={attribute?.id} className="">
                        <CollapsibleLayoutItem name={attribute.name}>
                            <ShowFilterItem
                                data={attribute}
                                key={attribute?.id}
                            />
                        </CollapsibleLayoutItem>
                    </li>
                </Fragment>
            ))}
        </ul>
    )
}
export default FilterSidebar
