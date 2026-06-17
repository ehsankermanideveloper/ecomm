'use client'
import CityFilters from '@/components/productList/filters/components/CityCheckBoxField'
import CollapsibleLayoutItem from '@/components/productList/filters/components/CollapsibleLayoutItem'
import PriceRangSlider from '@/components/productList/filters/components/priceRangSlider'
import ShowFilterItem from '@/components/productList/filters/components/showFilterItem'
import useFilterQuery from '@/hooks/useFilterQuery'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { Fragment, type FC } from 'react'

interface FilterSidebarProps {
    className?: string
    initialFilters?: any
    searchData?: any
}
const FilterSidebar: FC<FilterSidebarProps> = ({
    className,
    initialFilters,
    searchData: searchDataProp,
}) => {
    const activeSearchData = searchDataProp
    const filters =
        initialFilters || activeSearchData?.pages?.[0]?.result?.filters

    const isFirst = (index: number) => (index === 0 ? true : false)
    const t = useTranslations()
    const {
        setPriceFilter,
        filters: selectedFilters,
        clearAllFilters,
    } = useFilterQuery()
    const { price } = selectedFilters
    const priceRangeData = filters?.priceRange

    const citiesData = filters?.cities
    const onchange = ({ from, to }: { from: number; to: number }) => {
        setPriceFilter({ max: to, min: from })
    }

    return (
        <aside
            aria-label={t('filters')}
            className={cn(
                'flex h-[80vh] w-full flex-col overflow-y-auto overflow-x-hidden rounded-2xl p-3 lg:h-max lg:p-6',
                className
            )}
        >
            <form
                className="flex w-full flex-col"
                onSubmit={(e) => e.preventDefault()}
            >
                <ul className="flex w-full list-none flex-col">
            {(selectedFilters.attributes.length > 0 ||
                selectedFilters.brands.length > 0 ||
                selectedFilters.price !== null) && (
                <li className="flex w-full flex-row items-center justify-between gap-4 py-3 text-xl font-bold text-[#212121]">
                    <button
                        className="cursor-pointer text-base font-medium text-error-500 underline"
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
            {/* {brandsData && brandsData.length > 0 && (
                <>
                    <li key={'filter'} className="w-full">
                        <CollapsibleLayoutItem
                            name={t('brand')}
                            open={selectedFilters?.brands?.length > 0}
                        >
                            <BrandFilters brands={brandsData} />

                        </CollapsibleLayoutItem>
                    </li>
                    <div className="my-4 h-px w-full bg-[#E0E0E0]" />
                </>
            )} */}
            {citiesData && citiesData.length > 0 && (
                <>
                    <li key={'filter'} className="w-full">
                        <CollapsibleLayoutItem
                            name={t('city')}
                            open={selectedFilters?.cityIds?.length > 0}
                        >
                            <CityFilters cities={citiesData} />
                        </CollapsibleLayoutItem>
                    </li>
                    <div className="my-4 h-px w-full bg-[#E0E0E0]" />
                </>
            )}

            {filters?.attributes &&
                filters?.attributes?.map((attribute: any, index: number) => (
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
            </form>
        </aside>
    )
}
export default FilterSidebar
