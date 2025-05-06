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
    productId?: {
        productId: string
        slug: string
    }
}

export default function useProductData({
    field,
    value,
    productId,
}: Props = {}): ReturnProps {
    const { slug } = useParams()

    const [productInstanceId, productInstanceSlug] = useMemo(() => {
        if (productId) return [productId.productId, productId.slug]
        if (Array.isArray(slug) && slug.length >= 2) {
            return [slug[0], slug[1]]
        }
        return ['', '']
    }, [slug])

    const searchParams = useSearchParams()
    const optionField = searchParams.get('attributes[0][f]')
    const optionValue = searchParams.get('attributes[0][v]')

    const url = useMemo(() => {
        const baseUrl = `/v1/market/product/${productInstanceId}/${productInstanceSlug}`
        if (optionField && optionValue) {
            return `${baseUrl}?attributes[0][f]=${encodeURIComponent(optionField)}&attributes[0][v]=${encodeURIComponent(optionValue)}`
        }
        return baseUrl
    }, [productInstanceId, productInstanceSlug, optionField, optionValue])

    const queryKey = useMemo(
        () => [
            'product',
            productInstanceId,
            productInstanceSlug,
            optionField || field || '',
            optionValue || value || '',
        ],
        [productInstanceId, productInstanceSlug, optionField, optionValue]
    )

    const { data, isLoading, isError } = useQuery({
        queryKey,
        queryFn: async () => await fetchWithAuth(url).then((r) => r.json()),
        // staleTime: 5 * 60 * 1000,
        placeholderData: keepPreviousData,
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
