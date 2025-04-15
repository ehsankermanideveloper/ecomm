'use client'
import useFilterQuery from '@/hooks/useFilterQuery'
import { cn } from '@/lib/utils'
import { Fragment, type FC } from 'react'
import BrandFilters from './components/BrandCheckBoxField'
import CollapsibleLayoutItem from './components/CollapsibleLayoutItem'
import PriceRangSlider from './components/priceRangSlider'
import ShowFilterItem from './components/showFilterItem'
import { Brand, PriceRange } from './types'
import { PriceRangeType, ResultPLP } from '@/queries/productList/getProductList'
import { useTranslations } from 'next-intl'

interface FilterSidebarProps {
    filters?: ResultPLP['filters'] | null
    priceRange?: PriceRangeType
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
    const t = useTranslations()
    const {
        setPriceFilter,
        filters: selectedFilters,
        clearAllFilters,
    } = useFilterQuery()
    const { price } = selectedFilters
    const priceRangeData = priceRange || filters?.priceRange
    const brandsData = brands || filters?.brands
    const onchange = ({ from, to }: { from: number; to: number }) => {
        setPriceFilter({ max: to, min: from })
    }

    return (
        <ul
            className={cn(
                'flex h-[80vh] w-full flex-col overflow-y-auto overflow-x-hidden rounded-2xl p-3 lg:h-max lg:p-6',
                className
            )}
        >
            {(selectedFilters.attributes.length > 0 ||
                selectedFilters.brands.length > 0 ||
                selectedFilters.price !== null) && (
                <li className="flex w-full flex-row items-center justify-between gap-4 py-3 text-xl font-bold text-[#212121]">
                    <button
                        className="cursor-pointer text-base font-medium text-[#DF5D54] underline"
                        onClick={clearAllFilters}
                    >
                        {t('clear-all')}
                    </button>
                    <span className="text-gray-400">
                        {selectedFilters.attributes.length +
                            selectedFilters.brands.length +
                            (selectedFilters.price ? 1 : 0)}
                    </span>
                </li>
            )}
            {priceRangeData && (
                <>
                    <li key={'price'} className="w-full">
                        <CollapsibleLayoutItem name={t('price')} open>
                            <PriceRangSlider
                                from={price?.min}
                                to={price?.max}
                                onChange={onchange}
                                className={className}
                                max={priceRangeData?.max}
                                min={priceRangeData?.min}
                            />
                        </CollapsibleLayoutItem>
                    </li>
                    <div className="my-4 h-px max-h-96 w-full overflow-y-auto bg-[#E0E0E0]" />
                </>
            )}
            {brandsData && (
                <>
                    <li key={'filter'} className="w-full">
                        <CollapsibleLayoutItem
                            name={t('brand')}
                            open={
                                (brands?.length && brands?.length > 0) ||
                                selectedFilters?.brands?.length > 0
                            }
                        >
                            <BrandFilters brands={brandsData} />
                        </CollapsibleLayoutItem>
                    </li>
                    <div className="my-4 h-px w-full bg-[#E0E0E0]" />
                </>
            )}

            {filters?.attributes &&
                filters?.attributes?.map((attribute, index) => (
                    <Fragment key={attribute?.id}>
                        {!isFirst(index) && (
                            <div className="my-4 h-px w-full bg-[#E0E0E0]" />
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
