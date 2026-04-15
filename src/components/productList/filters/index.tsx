'use client'
import useFilterQuery from '@/hooks/useFilterQuery'
import { cn } from '@/lib/utils'
import { useGetProductList } from '@/queries/productList/getProductList'
import { useTranslations } from 'next-intl'
import { useParams, useSearchParams } from 'next/navigation'
import { Fragment, type FC } from 'react'
import BrandFilters from './components/BrandCheckBoxField'
import CollapsibleLayoutItem from './components/CollapsibleLayoutItem'
import PriceRangSlider from './components/priceRangSlider'
import ShowFilterItem from './components/showFilterItem'
import { SkeletonCard } from '@/components/loading/skeleton'
import useProductSearch from '@/queries/search/useProductSearch'
import { Filters } from './types'
import CityFilters from './components/CityCheckBoxField'

interface FilterSidebarProps {
    className?: string
    initialFilters?: any
    searchData?: any
}
const FilterSidebar: FC<FilterSidebarProps> = ({ className, initialFilters, searchData: searchDataProp }) => {
    const { slug } = useParams()
    const { query, sort } = useFilterQuery()

    const searchParams = useSearchParams()
    const q = searchParams.get('q') as string

    const url = searchParams.get('url') as string
    const keyword = searchParams.get('keyword') as string

    const { data: searchData } = useProductSearch({
        q,
        query,
        url,
        keyword,
        enabled: !searchDataProp,
    })

    const { data, isLoading } = useGetProductList({
        query,
        slug: slug as string,
        sort,
    })

    const activeSearchData = searchDataProp ?? searchData
    const filters = initialFilters || (!slug
        ? activeSearchData?.pages?.[0]?.result?.filters
        : data?.pages?.[0]?.result?.filters)

    const isFirst = (index: number) => (index === 0 ? true : false)
    const t = useTranslations()
    const {
        setPriceFilter,
        filters: selectedFilters,
        clearAllFilters,
    } = useFilterQuery()
    const { price } = selectedFilters
    const priceRangeData = filters?.priceRange
    const brandsData = filters?.brands
    const citiesData = filters?.cities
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
            {brandsData && brandsData.length > 0 && (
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
            )}
             {citiesData && citiesData.length > 0 && (
                <>
                    <li key={'filter'} className="w-full">
                        <CollapsibleLayoutItem
                            name={t('city')}
                            open={selectedFilters?.cityIds?.length > 0}
                        >
                            <CityFilters cities={citiesData}  />
                            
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
    )
}
export default FilterSidebar
