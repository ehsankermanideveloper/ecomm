'use client'
import useFilterQuery from '@/hooks/useFilterQuery'
import { cn } from '@/lib/utils'
import { Fragment, useEffect, type FC } from 'react'
import BrandFilters from './components/BrandCheckBoxField'
import CollapsibleLayoutItem from './components/CollapsibleLayoutItem'
import PriceRangSlider from './components/priceRangSlider'
import ShowFilterItem from './components/showFilterItem'
import { Filters, PriceRange } from './types'
import useUrl from '@/hooks/useUrl'
import { useParams } from 'next/navigation'

interface FilterSidebarProps {
    filters: Filters
    className?: string
}
const FilterSidebar: FC<FilterSidebarProps> = ({ className, filters }) => {
    const isFirst = (index: number) => (index === 0 ? true : false)
    const { setPriceFilter, filters: selectedFilters } = useFilterQuery()
    const { price } = selectedFilters
    const priceRange = filters?.priceRange
    const brands = filters?.brands
    const onchange = (price: PriceRange) => {
        setPriceFilter(price)
    }

    return (
        <ul className={cn('flex w-full flex-col rounded-2xl p-6', className)}>
            {priceRange && (
                <li key={'price'} className="w-full">
                    <CollapsibleLayoutItem name="Price" open>
                        <PriceRangSlider
                            from={price?.min}
                            to={price?.max}
                            onChange={onchange}
                            {...priceRange}
                            className={className}
                        />
                    </CollapsibleLayoutItem>
                </li>
            )}
            <div className="my-4 h-[1px] w-full bg-[#E0E0E0]" />
            {brands && (
                <li key={'filter'} className="w-full">
                    <CollapsibleLayoutItem
                        name="Brand"
                        open={selectedFilters.brands.length > 0}
                    >
                        <BrandFilters brands={brands} />
                    </CollapsibleLayoutItem>
                </li>
            )}

            <div className="my-4 h-[1px] w-full bg-[#E0E0E0]" />
            {filters?.attributes &&
                filters?.attributes?.map((attribute, index) => (
                    <Fragment key={attribute?.id}>
                        {!isFirst(index) && (
                            <div className="my-4 h-[1px] w-full bg-[#E0E0E0]" />
                        )}
                        <li key={attribute?.id} className="">
                            <CollapsibleLayoutItem
                                open={
                                    selectedFilters.attributes.filter(
                                        (item) => item.f === attribute.fieldName
                                    ).length > 0
                                }
                                name={attribute.name}
                            >
                                <ShowFilterItem
                                    fieldName={attribute.fieldName}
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
