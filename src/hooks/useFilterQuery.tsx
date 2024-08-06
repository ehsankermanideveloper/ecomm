import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useMemo } from 'react'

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
    brand: string[]
}

function attributesToQuery(attributes: AttributeProps[]) {
    return attributes
        .map((attr, index) => {
            return `attributes[${index}][f]=${attr.f}&attributes[${index}][v]=${attr.v}`
        })
        .join('&')
}
function brandToQuery(brands: string[]) {
    return brands
        .map((value, index) => {
            return `brand[${index}]=${value}`
        })
        .join('&')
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

    return brands
}

export default function useFilterQuery() {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const priceParam = searchParams.get('price')
    const brandParam = searchParams.get('brand')

    const attributes = parseAttributesFromQuery(searchParams)
    const brands = parseBrandsFromQuery(searchParams)
    const param = useMemo(
        () => (key: string) => searchParams.get(key),
        [searchParams]
    )

    const filters: Filters = useMemo(() => {
        const getFilters = () => {
            return {
                price: priceParam ? JSON.parse(priceParam) : null,
                attributes: attributes,
                brand: brandParam ? JSON.parse(brandParam) : [],
            }
        }
        return getFilters()
    }, [priceParam, attributes])

    const setFiltersOnUrl = ({
        attributes,
        price,
        brands,
    }: {
        brands?: string[]
        price?: PriceProps
        attributes?: AttributeProps[]
    }) => {
        var query = ''
        if (price) {
            query = `${price ? 'price[min]=' + price?.min + '&price[max]=' + price.max + '&' : ''}${attributesToQuery(filters.attributes)}`
        } else if (brands) {
            query = `${filters.price ? 'price[min]=' + filters?.price?.min + '&price[max]=' + filters?.price.max + '&' : ''}${attributesToQuery(filters.attributes)}${brandToQuery(brands)}`
        } else if (attributes) {
            query = `${filters.price ? 'price[min]=' + filters?.price?.min + '&price[max]=' + filters?.price.max + '&' : ''}${attributesToQuery(attributes)}`
        } else query = ''
        router.push(`${pathname}${query.length > 0 ? '?' + query : ''}`)
    }

    const clearAttributeFilter = (attribute: AttributeProps) => {
        const newAttributes = filters.attributes.filter(
            (item) => item.f !== attribute.f || item.v !== attribute.v
        )
        setFiltersOnUrl({ attributes: newAttributes })
    }

    const setPriceFilter = (price: PriceProps) => {
        setFiltersOnUrl({ price })
    }
    const setBrandFilter = (brand: string) => {
        setFiltersOnUrl({ brands: [...brands, brand] })
    }

    const addAttributeFilter = (newAttribute: AttributeProps) => {
        setFiltersOnUrl({
            attributes: [...filters.attributes, newAttribute],
        })
    }

    const isSelectedAttribute = useCallback(
        (props: AttributeProps) => {
            if (!filters.attributes) return false
            const attribute: AttributeProps[] = filters.attributes.filter(
                (item: AttributeProps) =>
                    item.f === props.f && item.v === props.v
            )
            if (attribute && attribute.length > 0) return true
            return false
        },
        [filters.attributes]
    )

    const query = useMemo(() => {
        const queryParams = `${filters.price ? 'price[min]=' + filters?.price?.min + '&price[max]=' + filters?.price.max + '&' : ''}${attributesToQuery(filters?.attributes)}`
        return queryParams
    }, [priceParam, attributes])

    const clear = () => {
        setFiltersOnUrl({
            attributes: [],
            price: null,
        })
    }

    return {
        param,
        setBrandFilter,
        addAttributeFilter,
        clearAttributeFilter,
        setPriceFilter,
        clear,
        filters,
        isSelectedAttribute,
        query,
    }
}
