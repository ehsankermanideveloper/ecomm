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

function attributesToQuery(attributes: AttributeProps[]) {
    return attributes
        ?.map((attr, index) => {
            return `attributes[${index}][f]=${attr.f}&attributes[${index}][v]=${encodeURIComponent(attr.v)}`
        })
        ?.join('&')
}

function brandToQuery(brands: string[]) {
    if (!brands) return ''
    return brands
        .map((value, index) => {
            return `brands[${index}]=${value}`
        })
        .join('&')
}

function usePriceFromUrl() {
    const searchParams = useSearchParams()

    // Use useMemo to parse the price only when searchParams change
    const price: PriceProps | null = useMemo(() => {
        const minPrice = searchParams.get('price[min]')
        const maxPrice = searchParams.get('price[max]')

        // Ensure both min and max price exist and are valid numbers
        if (minPrice && maxPrice) {
            const min = parseFloat(minPrice)
            const max = parseFloat(maxPrice)

            if (!isNaN(min) && !isNaN(max)) {
                return { min, max }
            }
        }
        return null // Return null if price parameters are invalid or missing
    }, [searchParams])

    return price
}

function priceToQuery(newPrice: PriceProps) {
    return newPrice && newPrice?.min && newPrice?.max
        ? `price[min]=${newPrice.min}&price[max]=${newPrice.max}`
        : ''
}

const parseAttributesFromQuery = (
    searchParams: URLSearchParams
): AttributeProps[] => {
    const attributes: AttributeProps[] = []
    const keys = Array.from(searchParams.keys()).filter((key) =>
        key.startsWith('attributes')
    )

    keys.forEach((key) => {
        const match = key.match(/attributes\[(\d+)\]\[(f|v)\]/)
        if (match) {
            const index = parseInt(match[1], 10)
            const field = match[2]

            if (!attributes[index]) {
                attributes[index] = { f: '', v: '' }
            }

            attributes[index][field] = searchParams.get(key) || ''
        }
    })

    return attributes
}

const parseBrandsFromQuery = (searchParams: URLSearchParams): string[] => {
    const brands: string[] = []

    const keys = Array.from(searchParams.keys()).filter((key) =>
        key.startsWith('brands')
    )

    keys.forEach((key) => {
        const match = key.match(/brands\[(\d+)\]/)

        if (match) {
            const index = parseInt(match[1], 10)
            brands[index] = searchParams.get(key) || ''
        }
    })
    return brands.filter((brand) => brand !== undefined)
}

export default function useFilterQuery() {
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const attributes = parseAttributesFromQuery(searchParams)
    const brands = parseBrandsFromQuery(searchParams)
    const price = usePriceFromUrl()
    const param = (key: string) => searchParams.get(key)

    const searchKey = searchParams.get('q')

    const filters: Filters = useMemo(() => {
        return {
            price: price ? price : null,
            attributes,
            brands,
        }
    }, [price, attributes, brands])
    const constructQueryString = ({
        newAttributes,
        newPrice,
        newBrands,
    }: {
        newBrands: string[]
        newPrice: PriceProps | null
        newAttributes: AttributeProps[]
    }) => {
        const query = [
            priceToQuery(newPrice),
            attributesToQuery(newAttributes),
            brandToQuery(newBrands),
        ]
            .filter(Boolean)
            .join('&')

        return query
    }

    const setFiltersOnUrl = ({
        attributes,
        price,
        brands,
    }: {
        brands?: string[]
        price?: PriceProps | null
        attributes?: AttributeProps[]
    }) => {
        console.log({ price, brands, attributes })

        const query = constructQueryString({
            newAttributes: attributes,
            newPrice: price,
            newBrands: brands,
        })

        const url = `${pathname}?${searchKey ? `q=${searchKey}` : ''}${query ? '&' : ''}${query}`

        if (typeof window !== undefined) window.history.pushState(null, '', url)
    }

    const clearAttributeFilter = (attribute: AttributeProps) => {
        const newAttributes = attributes.filter(
            (item) => item.f !== attribute.f || item.v !== attribute.v
        )
        setFiltersOnUrl({
            attributes: newAttributes,
            price,
            brands,
        })
    }

    const setPriceFilter = (newPrice: PriceProps) => {
        setFiltersOnUrl({ price: newPrice, attributes, brands })
    }

    const setBrandFilter = (brand: string) => {
        setFiltersOnUrl({
            brands: [...brands, brand],
            attributes: attributes,
            price: price,
        })
    }
    const clearAllBrandFilter = async () => {
        setFiltersOnUrl({
            brands: [],
            attributes: attributes,
            price: price,
        })
    }
    const clearAllAttributeFilter = async () => {
        setFiltersOnUrl({
            brands,
            attributes: [],
            price: price,
        })
    }
    const clearPriceFilter = async () => {
        console.log('hello')
        setFiltersOnUrl({
            price: null,
            attributes,
            brands,
        })
    }
    const clearBrandFilter = (brand: string) => {
        const newBrands = brands.filter((thisBrand) => thisBrand !== brand)

        setFiltersOnUrl({
            brands: newBrands,
            attributes: attributes,
            price: price,
        })
    }
    const addAttributeFilter = (newAttribute: AttributeProps) => {
        setFiltersOnUrl({
            attributes: [...attributes, newAttribute],
            brands,
            price,
        })
    }

    const query = useMemo(() => {
        const queryParams = constructQueryString({
            newAttributes: attributes,
            newBrands: brands,
            newPrice: price,
        })
        return queryParams
    }, [attributes, brands, price])

    const isSelectedAttribute = (props: AttributeProps) => {
        return attributes.some(
            (item) => item.f === props.f && item.v === props.v
        )
    }

    const isSelectedBrand = (value: string) => {
        return brands.includes(value)
    }

    const clear = () => {
        setFiltersOnUrl({
            attributes: [],
            price: null,
            brands: [],
        })
    }

    return {
        param,
        setBrandFilter,
        clearBrandFilter,
        clearAllAttributeFilter,
        clearAllBrandFilter,
        clearPriceFilter,
        addAttributeFilter,
        clearAttributeFilter,
        setPriceFilter,
        clear,
        filters,
        isSelectedAttribute,
        isSelectedBrand,
        query,
    }
}
