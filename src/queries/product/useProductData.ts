'use client'
import {
    AttributesProps,
    InstancesProps,
    Product,
    SuggestedInstanceProps,
} from '@/components/product/type'
import { useQuery } from '@tanstack/react-query'
import { useParams, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

type Props = {
    value?: string
    field?: string
}
export type GetProductBySlugResult = {
    product: Product
    instances: InstancesProps[]
    attributes: AttributesProps[]
    suggestedProductInstances: SuggestedInstanceProps[]
}
const getProductBySlug = async (
    slug: string
): Promise<Response<GetProductBySlugResult>> => {
    const response = await fetchWithAuth(`/v1/market/product/by-slug/${slug}`)
    return response.json()
}

export default function useProductData() {
    const { slug } = useParams()

    const productInstanceSlug = useMemo(() => {
        if (slug) {
            return slug
        }
        return ''
    }, [slug])

    const searchParams = useSearchParams()
    const optionField: (string | null)[] = []
    const optionValue: (string | null)[] = []

    optionField[0] = searchParams.get('attributes[0][f]')
    optionValue[0] = searchParams.get('attributes[0][v]')

    const { data, isLoading, isError } = useQuery({
        queryKey: [slug],
        queryFn: async () => await getProductBySlug(slug as string),
    })
    const suggestedInstance = data?.result?.suggestedProductInstances?.filter(
        (instance) =>
            instance.fieldsValue.filter(
                (item) =>
                    item.field.fieldName === optionField[0] &&
                    item?.options?.[0]?.value === optionValue[0]
            ).length > 0
    )

    return {
        product: data?.result?.product,
        instances: data?.result?.instances,
        attributes: data?.result?.attributes,
        suggestedInstance:
            suggestedInstance?.[0] ??
            data?.result?.suggestedProductInstances?.[0],
        isLoading,
        isError,
    }
}
