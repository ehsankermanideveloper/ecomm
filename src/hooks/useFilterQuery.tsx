import { usePathname, useSearchParams, useRouter } from 'next/navigation'
import { useMemo, useCallback } from 'react'
import { useDebounceValue } from 'usehooks-ts'

export interface AttributeProps {
    f: string
    v: string
}

type PriceProps = {
    min: number
    max: number
}

type Filters = {
    attributes: AttributeProps[]
    price: PriceProps | null
    brands: string[]
    cityIds: string[]
    categoryIds: string[]
    sort?: string
    discounted?: string
}

// -------------------- helpers --------------------

const buildQuery = (params: string[]) => params.filter(Boolean).join('&')

const attributesToQuery = (attributes: AttributeProps[]) =>
    buildQuery(
        attributes.map(
            (attr, index) =>
                `attributes[${index}][f]=${encodeURIComponent(attr.f)}&attributes[${index}][v]=${encodeURIComponent(attr.v)}`
        )
    )

const brandToQuery = (brands: string[]) =>
    buildQuery(
        brands.map(
            (brand, index) => `brands[${index}]=${encodeURIComponent(brand)}`
        )
    )

const cityToQuery = (cities: string[]) =>
    buildQuery(
        cities.map(
            (city, index) => `cityIds[${index}]=${encodeURIComponent(city)}`
        )
    )

const categoryToQuery = (categories: string[]) =>
    buildQuery(
        categories.map(
            (category, index) =>
                `categoryIds[${index}]=${encodeURIComponent(category)}`
        )
    )

const priceToQuery = (price: PriceProps | null) =>
    price && (price.min || price.max)
        ? `price[min]=${price.min}&price[max]=${price.max}`
        : ''

// -------------------- parsers --------------------

const parseAttributesFromQuery = (
    searchParams: URLSearchParams
): AttributeProps[] =>
    Array.from(searchParams.keys())
        .filter((key) => key.startsWith('attributes'))
        .reduce<AttributeProps[]>((attributes, key) => {
            const match = key.match(/attributes\[(\d+)\]\[(f|v)\]/)

            if (match) {
                const [, index, field] = match
                const idx = parseInt(index, 10)

                if (!attributes[idx]) {
                    attributes[idx] = { f: '', v: '' }
                }

                attributes[idx][field as 'f' | 'v'] =
                    searchParams.get(key) || ''
            }

            return attributes
        }, [])
        .filter(Boolean)

const parseBrandsFromQuery = (searchParams: URLSearchParams): string[] =>
    Array.from(searchParams.keys())
        .filter((key) => key.startsWith('brands'))
        .map((key) => searchParams.get(key) || '')
        .filter(Boolean)

const parseCitiesFromQuery = (searchParams: URLSearchParams): string[] =>
    Array.from(searchParams.keys())
        .filter((key) => key.startsWith('cityIds'))
        .map((key) => searchParams.get(key) || '')
        .filter(Boolean)

const parseCategoriesFromQuery = (searchParams: URLSearchParams): string[] =>
    Array.from(searchParams.keys())
        .filter((key) => key.startsWith('categoryIds'))
        .map((key) => searchParams.get(key) || '')
        .filter(Boolean)

const usePriceFromUrl = (): PriceProps | null => {
    const searchParams = useSearchParams()

    return useMemo(() => {
        const min = parseFloat(searchParams.get('price[min]') || '')
        const max = parseFloat(searchParams.get('price[max]') || '')

        return !isNaN(min) && !isNaN(max) ? { min, max } : null
    }, [searchParams])
}

// -------------------- hook --------------------

export default function useFilterQuery(searchName?: string | null) {
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const router = useRouter()

    // PLP store uses `search`; default hook reads `q`; keep both when rewriting URL
    const qParam = searchParams.get('q')
    const searchParam = searchParams.get('search')
    const searchKey = searchParams.get(searchName ?? 'q')
    const keyword = searchParams.get('keyword') || ''

    // parsed filters
    const attributes = useMemo(
        () => parseAttributesFromQuery(searchParams),
        [searchParams]
    )

    const brands = useMemo(
        () => parseBrandsFromQuery(searchParams),
        [searchParams]
    )

    const cityIds = useMemo(
        () => parseCitiesFromQuery(searchParams),
        [searchParams]
    )

    const categoryIds = useMemo(
        () => parseCategoriesFromQuery(searchParams),
        [searchParams]
    )

    const price = usePriceFromUrl()

    const sort = searchParams.get('sort') || ''
    const discounted = searchParams.get('discounted') || ''

    const filters: Filters = useMemo(
        () => ({
            attributes,
            price,
            brands,
            sort,
            cityIds,
            categoryIds,
            discounted,
        }),
        [attributes, price, brands, sort, cityIds, categoryIds, discounted]
    )

    // -------------------- query builder --------------------

    const constructQueryString = useCallback(
        ({
            newAttributes,
            newPrice,
            newBrands,
            sort,
            newCities,
            newCategories,
            newDiscounted,
        }: {
            newAttributes: AttributeProps[]
            newPrice: PriceProps | null
            newBrands: string[]
            newCities: string[]
            newCategories: string[]
            sort?: string
            newDiscounted?: string
        }) =>
            buildQuery([
                priceToQuery(newPrice),
                attributesToQuery(newAttributes),
                brandToQuery(newBrands),
                cityToQuery(newCities),
                categoryToQuery(newCategories),
                sort ? `sort=${encodeURIComponent(sort)}` : '',
                discounted
                    ? `discounted=${encodeURIComponent(discounted)}`
                    : '',
            ]),
        []
    )

    // -------------------- url updater --------------------

    const setFiltersOnUrl = useCallback(
        ({
            attributes = filters.attributes,
            price = filters.price,
            brands = filters.brands,
            sort = filters.sort,
            cityIds = filters.cityIds,
            categoryIds = filters.categoryIds,
            discounted = filters.discounted ?? '',
        }: Filters) => {
            const queryString = constructQueryString({
                newAttributes: attributes,
                newPrice: price,
                newBrands: brands,
                newCities: cityIds,
                newCategories: categoryIds,
                sort,
                newDiscounted: discounted,
            })

            const params = new URLSearchParams()

            // keep search text (store uses `search`, other pages often use `q`)
            if (qParam) {
                params.set('q', qParam)
            }
            if (searchParam) {
                params.set('search', searchParam)
            }
            // custom param name when caller passes searchName not covered above
            if (
                searchName &&
                searchName !== 'q' &&
                searchName !== 'search' &&
                searchKey
            ) {
                params.set(searchName, searchKey)
            }

            // keep keyword
            if (keyword) {
                params.set('keyword', keyword)
            }

            // append filters
            if (queryString) {
                const filterParams = new URLSearchParams(queryString)

                filterParams.forEach((value, key) => {
                    params.append(key, value)
                })
            }

            router.push(`${pathname}?${params.toString()}`, {
                scroll: false,
            })
        },
        [
            constructQueryString,
            filters,
            keyword,
            pathname,
            qParam,
            router,
            searchKey,
            searchName,
            searchParam,
            discounted,
        ]
    )

    // -------------------- actions --------------------

    const clearFilter = useCallback(
        (filter: keyof Filters) => {
            setFiltersOnUrl({
                ...filters,
                [filter]: filter === 'price' ? null : [],
            })
        },
        [filters, setFiltersOnUrl]
    )

    const addFilter = useCallback(
        (filter: keyof Filters, value: any) => {
            const currentFilterValue = filters[filter]

            const updatedValue = Array.isArray(currentFilterValue)
                ? [...currentFilterValue, value]
                : value

            setFiltersOnUrl({
                ...filters,
                [filter]: updatedValue,
            })
        },
        [filters, setFiltersOnUrl]
    )

    const setPriceFilter = useCallback(
        (newPrice: PriceProps) => {
            setFiltersOnUrl({
                ...filters,
                price: newPrice,
            })
        },
        [filters, setFiltersOnUrl]
    )

    const clearAttributesFilter = useCallback(
        (attributesToRemove: AttributeProps[]) => {
            setFiltersOnUrl({
                ...filters,
                attributes: filters.attributes.filter(
                    (currentAttr) =>
                        !attributesToRemove.some(
                            (toRemove) =>
                                toRemove.f === currentAttr.f &&
                                toRemove.v === currentAttr.v
                        )
                ),
            })
        },
        [filters, setFiltersOnUrl]
    )

    // -------------------- debounced query --------------------

    const immediateQuery = useMemo(
        () =>
            constructQueryString({
                newAttributes: attributes,
                newBrands: brands,
                newPrice: price,
                newCities: cityIds,
                newCategories: categoryIds,
                sort,
                newDiscounted: discounted,
            }),
        [
            attributes,
            brands,
            price,
            cityIds,
            categoryIds,
            sort,
            constructQueryString,
            discounted,
        ]
    )

    const [debouncedQuery] = useDebounceValue(immediateQuery, 800)

    const numberOfFilters = () => {
        const grouped = attributes?.reduce<Record<string, AttributeProps[]>>(
            (acc, item) => {
                if (!acc[item.f]) {
                    acc[item.f] = []
                }

                acc[item.f].push(item)

                console.log({ acc })
                return acc
            },
            {}
        )

        const attributeNum = Object.keys(grouped)?.length ?? 0
        const brandNum = brands?.length > 0 ? 1 : 0
        const citiesNum = cityIds?.length > 0 ? 1 : 0
        const priceNum = price?.max || price?.min ? 1 : 0

        return (
            Number(attributeNum ?? 0) +
            Number(brandNum ?? 0) +
            Number(citiesNum ?? 0) +
            Number(priceNum ?? 0)
        )
    }

    // -------------------- return --------------------

    return {
        sort,
        numberOfFilters: numberOfFilters(),
        setSort: (sortOption: string) => addFilter('sort', sortOption),

        param: (key: string) => searchParams.get(key),

        setPriceFilter,

        clearPriceFilter: () => clearFilter('price'),

        addAttributeFilter: (newAttribute: AttributeProps) =>
            addFilter('attributes', newAttribute),

        clearAttributeFilter: (attribute: AttributeProps) =>
            setFiltersOnUrl({
                ...filters,
                attributes: filters.attributes.filter(
                    (a) => a.f !== attribute.f || a.v !== attribute.v
                ),
            }),

        clearAttributesFilter,

        setBrandFilter: (brand: string) => addFilter('brands', brand),

        setCityFilter: (city: string) => addFilter('cityIds', city),

        setCategoryFilter: (category: string) =>
            addFilter('categoryIds', category),

        clearBrandFilter: (brand: string) =>
            setFiltersOnUrl({
                ...filters,
                brands: filters?.brands?.filter((b) => b !== brand),
            }),

        clearCityFilter: (city: string) =>
            setFiltersOnUrl({
                ...filters,
                cityIds: filters?.cityIds?.filter((b) => b !== city),
            }),

        clearCategoryFilter: (category: string) =>
            setFiltersOnUrl({
                ...filters,
                categoryIds: filters?.categoryIds?.filter(
                    (b) => b !== category
                ),
            }),

        clearAllAttributeFilter: () => clearFilter('attributes'),

        clearAllBrandFilter: () => clearFilter('brands'),

        clearAllCityFilter: () => clearFilter('cityIds'),

        clearAllCategoryFilter: () => clearFilter('categoryIds'),

        clearAllFilters: () =>
            setFiltersOnUrl({
                attributes: [],
                price: null,
                brands: [],
                cityIds: [],
                categoryIds: [],
            }),

        filters,

        isSelectedAttribute: (props: AttributeProps) =>
            attributes.some((item) => item.f === props.f && item.v === props.v),

        isSelectedBrand: (value: string) => brands.includes(value),

        isSelectedCity: (value: string) => cityIds.includes(value),

        isSelectedCategory: (value: string) => categoryIds.includes(value),

        query: debouncedQuery,
    }
}
