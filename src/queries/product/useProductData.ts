'use client'
import {
    AttributesProps,
    InstancesProps,
    Product,
    SuggestedInstanceProps,
} from '@/components/product/type'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useParams, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

type ReturnProps = {
    product: Product
    instances: InstancesProps[]
    attributes: AttributesProps[]
    suggestedInstance: SuggestedInstanceProps | null
    isLoading: boolean
    isError: boolean
}

type Props = {
    value?: string
    field?: string
}

export default function useProductData({
    field,
    value,
}: Props = {}): ReturnProps {
    const { slug } = useParams()

    const productInstanceSlug = useMemo(() => {
        if (slug) {
            return slug
        }
        return ''
    }, [slug])

    const searchParams = useSearchParams()
    const optionField = searchParams.get('attributes[0][f]')
    const optionValue = searchParams.get('attributes[0][v]')

    const url = useMemo(() => {
        const baseUrl = `/v1/market/product/by-slug/${productInstanceSlug}`
        if (optionField && optionValue) {
            return `${baseUrl}?attributes[0][f]=${encodeURIComponent(optionField)}&attributes[0][v]=${encodeURIComponent(optionValue)}`
        }
        return baseUrl
    }, [productInstanceSlug, optionField, optionValue])

    const queryKey = useMemo(
        () => [
            'product',

            productInstanceSlug,
            optionField || field || '',
            optionValue || value || '',
        ],
        [productInstanceSlug, optionField, optionValue]
    )

    const { data, isLoading, isError } = useQuery({
        queryKey: [url],
        queryFn: async () => await fetchWithAuth(url).then((r) => r.json()),
        placeholderData: true,
    })

    const {
        product = null,
        instances = [],
        suggestedInstance = null,
        attributes = [],
    } = data?.success ? data?.result : {}

    return {
        product,
        instances,
        attributes,
        suggestedInstance,
        isLoading,
        isError,
    }
}
