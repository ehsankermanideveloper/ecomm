'use client'

import useFilterQuery, { AttributeProps } from '@/hooks/useFilterQuery'
import { cn } from '@/lib/utils'
import { AttributesType } from '@/queries/productList/getProductList'
import { X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Fragment, useEffect, useState, type FC } from 'react'
import { useGetProductList } from '../../../_hooks/useProducts'
import BrandFilters from './components/BrandCheckBoxField'
import CategoryFilters from './components/CategoryCheckBoxField'
import CityFilters from './components/CityCheckBoxField'
import CollapsibleLayoutItem from './components/CollapsibleLayoutItem'
import PriceRangSlider from './components/priceRangSlider'
import ShowFilterItem from './components/showFilterItem'

type groupedType = Record<string, { name: string; selected: AttributeProps[] }>

interface FilterSidebarProps {
    className?: string
    title?: string
    storeId?: string
    initialFilters?: any
    searchData?: string
}

const FilterSidebar: FC<FilterSidebarProps> = ({
    className,
    title,
    initialFilters,
    storeId,
    searchData,
}) => {
    const t = useTranslations()
    const { query, sort } = useFilterQuery('search')

    const [uniqueNames, setUniqueNames] = useState<
        { name: string; selected: AttributeProps[] }[]
    >([])

    const { data } = useGetProductList({
        query,
        storeId,
        sort,
    })

    const filters = initialFilters || data?.pages?.[0]?.result?.filters

    const {
        setPriceFilter,
        filters: selectedFilters,
        clearAllCityFilter,
        clearAllBrandFilter,
        clearPriceFilter,
        clearAttributesFilter,
        clearAllCategoryFilter,
    } = useFilterQuery('search')

    const { price } = selectedFilters

    const priceRangeData = filters?.priceRange
    const brandsData = filters?.brands
    const citiesData = filters?.cities
    const categoriesData = filters?.categories

    const onchange = ({ from, to }: { from: number; to: number }) => {
        setPriceFilter({ max: to, min: from })
    }

    const isFilter =
        selectedFilters.attributes.length ||
        selectedFilters.brands.length ||
        selectedFilters.cityIds.length ||
        selectedFilters.categoryIds.length ||
        selectedFilters.price ||
        selectedFilters.sort

    // ✅ FIXED GROUPING (stable + safe)
    useEffect(() => {
        if (!selectedFilters.attributes.length || !filters?.attributes) {
            setUniqueNames([])
            return
        }

        const grouped: groupedType = {}

        selectedFilters.attributes.forEach(({ f, v }) => {
            const attribute = filters.attributes.find(
                (attr: AttributesType) => attr.fieldName === f
            )

            if (!attribute?.name) return

            if (!grouped[attribute.name]) {
                grouped[attribute.name] = {
                    name: attribute.name,
                    selected: [],
                }
            }

            grouped[attribute.name].selected.push({ f, v })
        })

        setUniqueNames(Object.values(grouped))
    }, [selectedFilters.attributes, filters?.attributes])

    return (
        <aside
            aria-label={t('filters')}
            className={cn(
                'flex h-[80vh] w-full flex-col overflow-y-auto overflow-x-hidden rounded-2xl p-3 lg:h-max lg:p-0',
                className
            )}
        >
            {title && (
                <p className="mb-2 text-xl font-bold text-grayscale-950">
                    {title}
                </p>
            )}
            <form
                className="flex w-full flex-col"
                onSubmit={(e) => e.preventDefault()}
            >
                <ul className="flex w-full list-none flex-col">
            {/* ACTIVE FILTERS */}
            {isFilter && (
                <li className="flex w-full flex-row flex-wrap items-center gap-2 py-3">
                    {/* ATTRIBUTES GROUPS */}
                    {uniqueNames?.map(({ name, selected }) => (
                        <div
                            key={name}
                            className="flex h-[30px] items-center gap-1 rounded-full border px-2 text-sm text-grayscale-700"
                        >
                            <button
                                type="button"
                                onClick={() => clearAttributesFilter(selected)}
                            >
                                <X size={12} />
                            </button>

                            {name}
                        </div>
                    ))}

                    {/* BRANDS */}
                    {selectedFilters.brands.length > 0 && (
                        <div className="flex h-[30px] items-center gap-1 rounded-full border px-2 text-sm text-grayscale-700">
                            <button type="button" onClick={clearAllBrandFilter}>
                                <X size={12} />
                            </button>
                            {t('brand')}
                        </div>
                    )}

                    {/* CITIES */}
                    {selectedFilters.cityIds.length > 0 && (
                        <div className="flex h-[30px] items-center gap-1 rounded-full border px-2 text-sm text-grayscale-700">
                            <button type="button" onClick={clearAllCityFilter}>
                                <X size={12} />
                            </button>
                            {t('city')}
                        </div>
                    )}

                    {/* CATEGORIES */}
                    {selectedFilters.categoryIds.length > 0 && (
                        <div className="flex h-[30px] items-center gap-1 rounded-full border px-2 text-sm text-grayscale-700">
                            <button
                                type="button"
                                onClick={clearAllCategoryFilter}
                            >
                                <X size={12} />
                            </button>
                            {t('category')}
                        </div>
                    )}

                    {/* PRICE */}
                    {selectedFilters.price && (
                        <div className="flex h-[30px] items-center gap-1 rounded-full border px-2 text-sm text-grayscale-700">
                            <button type="button" onClick={clearPriceFilter}>
                                <X size={12} />
                            </button>
                            {t('price')}
                        </div>
                    )}
                </li>
            )}

            {/* CATEGORIES */}
            {categoriesData?.length > 0 && (
                <>
                    <li className="w-full">
                        <CollapsibleLayoutItem
                            name={t('category')}
                            open={selectedFilters?.categoryIds?.length > 0}
                        >
                            <CategoryFilters categories={categoriesData} />
                        </CollapsibleLayoutItem>
                    </li>

                    <div className="h-px w-full bg-[#E0E0E0] md:my-2" />
                </>
            )}

            {/* PRICE FILTER */}
            {priceRangeData && (
                <>
                    <li className="w-full">
                        <CollapsibleLayoutItem name={t('price')}>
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

                    <div className="h-px w-full bg-[#E0E0E0] md:my-2" />
                </>
            )}

            {/* BRANDS */}
            {brandsData?.length > 0 && (
                <>
                    <li className="w-full">
                        <CollapsibleLayoutItem
                            name={t('brand')}
                            open={selectedFilters?.brands?.length > 0}
                        >
                            <BrandFilters brands={brandsData} />
                        </CollapsibleLayoutItem>
                    </li>

                    <div className="h-px w-full bg-[#E0E0E0] md:my-2" />
                </>
            )}

            {/* CITIES */}
            {citiesData?.length > 0 && (
                <>
                    <li className="w-full">
                        <CollapsibleLayoutItem
                            name={t('city')}
                            open={selectedFilters?.cityIds?.length > 0}
                        >
                            <CityFilters cities={citiesData} />
                        </CollapsibleLayoutItem>
                    </li>

                    <div className="h-px w-full bg-[#E0E0E0] md:my-2" />
                </>
            )}

            {/* ATTRIBUTES */}
            {filters?.attributes?.map(
                (attribute: AttributesType, index: number) => {
                    const isOpen = selectedFilters.attributes.some(
                        (item) => item.f === attribute.fieldName
                    )

                    return (
                        <Fragment key={attribute?.id}>
                            {index !== 0 && (
                                <div className="h-px w-full bg-[#E0E0E0] md:my-2" />
                            )}

                            <li>
                                <CollapsibleLayoutItem
                                    open={isOpen}
                                    name={attribute.name}
                                >
                                    <ShowFilterItem
                                        fieldName={attribute.fieldName}
                                        data={attribute}
                                    />
                                </CollapsibleLayoutItem>
                            </li>
                        </Fragment>
                    )
                }
            )}
                </ul>
            </form>
        </aside>
    )
}

export default FilterSidebar
