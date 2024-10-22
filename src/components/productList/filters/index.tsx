'use client'
import useFilterQuery from '@/hooks/useFilterQuery'
import { cn } from '@/lib/utils'
import { Fragment, type FC } from 'react'
import BrandFilters from './components/BrandCheckBoxField'
import CollapsibleLayoutItem from './components/CollapsibleLayoutItem'
import PriceRangSlider from './components/priceRangSlider'
import ShowFilterItem from './components/showFilterItem'
import { Brand, PriceRange } from './types'
import { ResultPLP } from '@/queries/productList/getProductList'

interface FilterSidebarProps {
    filters?: ResultPLP['filters']
    priceRange?: PriceRange
    brands?: Brand[]
    className?: string
}
const FilterSidebar: FC<FilterSidebarProps> = ({
    className,
    filters,
    brands,
    priceRange,
}) => {
    const isFirst = (index: number) => (index === 0 ? true : false)
    const { setPriceFilter, filters: selectedFilters } = useFilterQuery()
    const { price } = selectedFilters
    const priceRangeData = filters?.priceRange ?? priceRange
    const brandsData = filters?.brands ?? brands
    const onchange = ({ from, to }: { from: number; to: number }) => {
        setPriceFilter({ max: to, min: from })
    }

    return (
        <ul
            className={cn(
                'flex h-[80vh] w-full flex-col overflow-y-auto overflow-x-hidden rounded-2xl p-6 lg:h-max',
                className
            )}
        >
            {priceRangeData && (
                <li key={'price'} className="w-full">
                    <CollapsibleLayoutItem name="Price" open>
                        <PriceRangSlider
                            from={price?.min}
                            to={price?.max}
                            onChange={onchange}
                            {...priceRangeData}
                            className={className}
                        />
                    </CollapsibleLayoutItem>
                </li>
            )}
            <div className="my-4 h-[0.0625rem] max-h-96 w-full overflow-y-auto bg-[#E0E0E0]" />
            {brandsData && (
                <li key={'filter'} className="w-full">
                    <CollapsibleLayoutItem
                        name="Brand"
                        open={
                            brands?.length > 0 ||
                            selectedFilters?.brands?.length > 0
                        }
                    >
                        <BrandFilters brands={brandsData} />
                    </CollapsibleLayoutItem>
                </li>
            )}

            <div className="my-4 h-[0.0625rem] w-full bg-[#E0E0E0]" />
            {filters?.attributes &&
                filters?.attributes?.map((attribute, index) => (
                    <Fragment key={attribute?.id}>
                        {!isFirst(index) && (
                            <div className="my-4 h-[0.0625rem] w-full bg-[#E0E0E0]" />
                        )}
                        <li className="">
                            <CollapsibleLayoutItem
                                open={
                                    selectedFilters.attributes.filter(
                                        (item) => item.f === attribute.fieldName
                                    ).length > 0
                                }
                                name={attribute.name}
                            >
                                <ShowFilterItem
                                    fieldName={attribute?.fieldName}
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
