import { useContext, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useParams, useSearchParams } from 'next/navigation'
import { productCtx } from '@/components/product/context'
import {
    AttributesProps,
    InstancesProps,
    ProductProps,
    SuggestedInstanceProps,
} from '@/components/product/type'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

type ReturnProps = {
    product: ProductProps | null
    instances: InstancesProps[]
    seller: SuggestedInstanceProps | null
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
    const { featureID } = useContext(productCtx)

    const [productInstanceId, productInstanceSlug] = useMemo(() => {
        if (Array.isArray(slug) && slug.length >= 2) {
            return [slug[0], slug[1]]
        }
        return ['', '']
    }, [slug])

    const searchParams = useSearchParams()
    const optionField = searchParams.get('attributes[0][f]')
    const optionValue = searchParams.get('attributes[0][v]')

    const url = useMemo(() => {
        const baseUrl = `/market/product/${productInstanceId}/${productInstanceSlug}`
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
            optionField || '',
            optionValue || '',
        ],
        [productInstanceId, productInstanceSlug, optionField, optionValue]
    )

    const { data, isLoading, isError } = useQuery({
        queryKey,
        queryFn: async () => {
            const response = await fetchWithAuth(url)
            if (!response.ok) {
                throw new Error('Network response was not ok')
            }
            return response.json()
        },
        enabled: true,
        staleTime: 5 * 60 * 1000,
    })

    const {
        product = null,
        instances = [],
        suggestedInstance = null,
        attributes = [],
    } = data?.success ? data.result : {}

    const seller = useMemo(() => {
        if (!instances || !featureID) return null
        return (
            instances.find((instance) =>
                instance.fieldsValue.some(
                    (field) => field.fieldId === featureID
                )
            ) || null
        )
    }, [instances, featureID])

    return {
        seller,
        product,
        instances,
        attributes,
        suggestedInstance,
        isLoading,
        isError,
    }
}
