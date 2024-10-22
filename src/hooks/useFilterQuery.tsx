import { usePathname, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'

interface AttributeProps {
    f: string
    v: string
}

type PriceProps = {
    min: number
    max: number
} | null

type Filters = {
    attributes: AttributeProps[]
    price: PriceProps | null
    brands: string[] | null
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

const priceToQuery = (price: PriceProps) =>
    price?.min || price?.max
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
                const [_, index, field] = match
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

const usePriceFromUrl = (): PriceProps => {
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
    const attributes = parseAttributesFromQuery(searchParams)
    const brands = parseBrandsFromQuery(searchParams)
    const price = usePriceFromUrl()
    const searchKey = searchParams.get('q')

    const filters: Filters = useMemo(
        () => ({ attributes, price, brands }),
        [attributes, price, brands]
    )

    const constructQueryString = ({
        newAttributes,
        newPrice,
        newBrands,
    }: {
        newAttributes: AttributeProps[]
        newPrice: PriceProps | null
        newBrands: string[]
    }) =>
        buildQuery([
            priceToQuery(newPrice),
            attributesToQuery(newAttributes),
            brandToQuery(newBrands),
        ])

    const setFiltersOnUrl = ({
        attributes = filters.attributes,
        price = filters.price,
        brands = filters.brands,
    }: Filters) => {
        const queryString = constructQueryString({
            newAttributes: attributes,
            newPrice: price,
            newBrands: brands,
        })
        const url = `${pathname}?${searchKey ? `q=${searchKey}&` : ''}${queryString}`

        if (window.location.href !== url) {
            window.history.pushState(null, '', url)
        }
    }

    const clearFilter = (filter: keyof Filters) => {
        setFiltersOnUrl({
            ...filters,
            [filter]: filter === 'price' ? null : [],
        })
    }

    const addFilter = (filter: keyof Filters, value: any) => {
        setFiltersOnUrl({
            ...filters,
            [filter]: Array.isArray(filters[filter])
                ? [...filters[filter], value]
                : value,
        })
    }

    const setPriceFilter = (newPrice: PriceProps) => {
        setFiltersOnUrl({
            price: newPrice,
            attributes: filters.attributes,
            brands: filters.brands,
        })
    }

    return {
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
            [attributes, brands, price]
        ),
    }
}
