import { usePathname, useSearchParams } from 'next/navigation'
import { useMemo, useCallback } from 'react'

interface AttributeProps {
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
    sort?: string
}

// Reusable query-building functions
const buildQuery = (params: string[]) => params.filter(Boolean).join('&')

const attributesToQuery = (attributes: AttributeProps[]) =>
    buildQuery(
        attributes.map(
            (attr, index) =>
                `attributes[${index}][f]=${attr.f}&attributes[${index}][v]=${encodeURIComponent(attr.v)}`
        )
    )

const brandToQuery = (brands: string[]) =>
    buildQuery(brands.map((brand, index) => `brands[${index}]=${brand}`))

const priceToQuery = (price: PriceProps | null) =>
    price && (price.min || price.max)
        ? `price[min]=${price.min}&price[max]=${price.max}`
        : ''

// Extracting values from searchParams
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
                if (!attributes[idx]) attributes[idx] = { f: '', v: '' }
                attributes[idx][field as 'f' | 'v'] =
                    searchParams.get(key) || ''
            }
            return attributes
        }, [])

const parseBrandsFromQuery = (searchParams: URLSearchParams): string[] =>
    Array.from(searchParams.keys())
        .filter((key) => key.startsWith('brands'))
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

export default function useFilterQuery() {
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const attributes = useMemo(
        () => parseAttributesFromQuery(searchParams),
        [searchParams]
    )
    const brands = useMemo(
        () => parseBrandsFromQuery(searchParams),
        [searchParams]
    )
    const price = usePriceFromUrl()
    const searchKey = searchParams.get('q')
    const keyword = searchParams.get('keyword') as string

    const sort = searchParams.get('sort') || ''

    const filters: Filters = useMemo(
        () => ({ attributes, price, brands,sort }),
        [attributes, price, brands,sort]
    )

    const constructQueryString = useCallback(
        ({
            newAttributes,
            newPrice,
            newBrands,
            sort,
        }: {
            newAttributes: AttributeProps[]
            newPrice: PriceProps | null
            newBrands: string[]
            sort?: string
        }) =>
            buildQuery([
                priceToQuery(newPrice),
                attributesToQuery(newAttributes),
                brandToQuery(newBrands),
                sort ? `sort=${sort}` : '',
            ]),
        []
    )

    const setFiltersOnUrl = useCallback(
        ({
            attributes = filters.attributes,
            price = filters.price,
            brands = filters.brands,
            sort = filters.sort,
        }: Filters) => {
            const queryString = constructQueryString({
                newAttributes: attributes,
                newPrice: price,
                newBrands: brands,
                sort,
            })
            const url = `${pathname}?${searchKey ? `q=${searchKey}&` : ''}${keyword ? `keyword=${keyword}&` : ''} ${queryString}`

            if (window.location.href !== url) {
                window.history.pushState(null, '', url)
            }
        },
        [constructQueryString, filters, pathname, searchKey]
    )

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
                price: newPrice,
                attributes: filters.attributes,
                brands: filters.brands,
            })
        },
        [filters.attributes, filters.brands, setFiltersOnUrl]
    )

    return {
        sort,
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
        setBrandFilter: (brand: string) => addFilter('brands', brand),
        clearBrandFilter: (brand: string) =>
            setFiltersOnUrl({
                ...filters,
                brands: filters.brands.filter((b) => b !== brand),
            }),
        clearAllAttributeFilter: () => clearFilter('attributes'),
        clearAllBrandFilter: () => clearFilter('brands'),
        clearAllFilters: () =>
            setFiltersOnUrl({ attributes: [], price: null, brands: [] }),
        filters,
        isSelectedAttribute: (props: AttributeProps) =>
            attributes.some((item) => item.f === props.f && item.v === props.v),
        isSelectedBrand: (value: string) => brands.includes(value),
        query: useMemo(
            () =>
                constructQueryString({
                    newAttributes: attributes,
                    newBrands: brands,
                    newPrice: price,
                }),
            [attributes, brands, price, constructQueryString,sort,keyword,searchKey]
        ),
    }
}
