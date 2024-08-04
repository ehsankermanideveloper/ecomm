'use client'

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

function attributesToQuery(attributes: AttributeProps[]) {
    return attributes
        .map((attr, index) => {
            return `attributes[${index}][f]=${encodeURIComponent(attr.f)}&attributes[${index}][v]=${encodeURIComponent(attr.v)}`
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

export default function useFilterQuery() {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const thisAttributes = searchParams.get('attributes')
    const priceParam = searchParams.get('price')
    const search = searchParams.get('q')

    const attributes = parseAttributesFromQuery(searchParams)

    const param = useMemo(
        () => (key: string) => searchParams.get(key),
        [searchParams]
    )

    const pushNewFilter = ({ price, search, attributes }) => {
        router.push(
            `${pathname}?${price ? 'price[min]=' + price.min + '&price[max]=' + price.max : ''}${search ? '&q=' + search : ''}&${attributesToQuery(attributes)}`
        )
    }

    const clearAttributeFilter = (attribute: AttributeProps) => {
        const newAttributes = attributes.filter(
            (item) => item.f !== attribute.f || item.v !== attribute.v
        )
        pushNewFilter({
            attributes: newAttributes,
            price: priceParam,
            search,
        })
    }

    const setPriceFilter = useCallback(
        (price: PriceProps) => {
            const params = new URLSearchParams(searchParams.toString())
            params.set('price', JSON.stringify(price))
            router.push(`${pathname}?${params.toString()}`)
        },
        [router, pathname, searchParams]
    )

    const addSearch = useCallback(
        (q: string) => {
            const params = new URLSearchParams(searchParams.toString())
            params.set('q', q)
            router.push(`${pathname}?${params.toString()}`)
        },
        [router, pathname, searchParams]
    )

    const filters = useMemo(() => {
        return {
            price: JSON.parse(priceParam),
            attributes: attributes,
            search,
        }
    }, [priceParam, attributes, search])

    const isSelectedAttribute = useCallback(
        (props: AttributeProps) => {
            if (!attributes) return false
            const attribute: AttributeProps[] = attributes.filter(
                (item: AttributeProps) =>
                    item.f === props.f && item.v === props.v
            )

            if (attribute && attribute.length > 0) return true

            return false
        },
        [attributes]
    )

    const query = useMemo(() => {
        const price = filters.price
        const attributes = filters.attributes
        return `${price ? 'price[min]=' + price.min + '&price[max]=' + price.max + '&' : ''}${search ? '&q=' + search + '&' : ''}${attributesToQuery(attributes)}`
    }, [filters])

    const addAttributeFilter = useCallback(
        (props: AttributeProps) => {
            pushNewFilter({
                attributes: [...filters.attributes, props],
                price: filters.price,
                search: filters.search,
            })
        },
        [filters]
    )

    const clear = () => {}

    return {
        param,
        addAttributeFilter,
        clearAttributeFilter,
        setPriceFilter,
        addSearch,
        clear,
        filters,
        isSelectedAttribute,
        query,
    }
}
