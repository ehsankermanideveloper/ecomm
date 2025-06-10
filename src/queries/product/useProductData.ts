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

function getAvailableAttributeValuesByLevel(
    instances: SuggestedInstanceProps[],
    optionField: (string | null | undefined)[],
    optionValue: (string | null | undefined)[]
): Record<number, string[]> {
    const availableAttributes: Record<number, string[]> = {}
    let filteredInstances = [...instances]

    for (let level = 0; level < 3; level++) {
        const fieldName = optionField[level]

        const valuesSet = new Set<string>()

        filteredInstances.forEach((instance) => {
            instance.fieldsValue.forEach((fv) => {
                if (!fieldName) {
                    valuesSet.add(fv.options[0].value)
                } else if (
                    fv.field.fieldName === fieldName &&
                    fv.options?.[0]?.value
                ) {
                    valuesSet.add(fv.options[0].value)
                }
            })
        })

        availableAttributes[level] = Array.from(valuesSet)

        const selectedValue = optionValue[level]

        if (selectedValue) {
            filteredInstances = filteredInstances.filter((instance) =>
                instance.fieldsValue.some(
                    (fv) =>
                        fv.field.fieldName === fieldName &&
                        fv.options?.[0]?.value === selectedValue
                )
            )
        } else {
            filteredInstances = [...instances]
        }
    }

    return availableAttributes
}

export default function useProductData() {
    const { slug } = useParams()

    const searchParams = useSearchParams()
    const optionField: (string | null)[] = []
    const optionValue: (string | null)[] = []

    optionField[0] = searchParams.get('attributes[0][f]')
    optionValue[0] = searchParams.get('attributes[0][v]')

    optionField[1] = searchParams.get('attributes[1][f]')
    optionValue[1] = searchParams.get('attributes[1][v]')

    optionField[2] = searchParams.get('attributes[2][f]')
    optionValue[2] = searchParams.get('attributes[2][v]')

    const { data, isLoading, isError } = useQuery({
        queryKey: [slug],
        refetchOnMount: false,
        queryFn: async () => await getProductBySlug(slug as string),
    })

    const selectedInstances = useMemo(() => {
        if (!data?.result?.suggestedProductInstances) return []

        let result = data.result.suggestedProductInstances

        for (let i = 0; i < optionField.length; i++) {
            if (optionField[i] && optionValue[i]) {
                result = result.filter((instance) =>
                    instance.fieldsValue.some(
                        (fv) =>
                            fv.field.fieldName === optionField[i] &&
                            fv.options?.[0]?.value === optionValue[i]
                    )
                )
            }
        }

        return result
    }, [
        data?.result?.suggestedProductInstances,
        optionField.join(),
        optionValue.join(),
    ])

    const availableAttributes = useMemo(() => {
        if (!data?.result) return {}

        console.log('data', data.result.suggestedProductInstances)
        return getAvailableAttributeValuesByLevel(
            data?.result?.suggestedProductInstances || [],
            optionField,
            optionValue
        )
    }, [data?.result, optionField, optionValue])

    const selectedInstance = selectedInstances[0]
    const sellers = selectedInstances.slice(1)

    return {
        product: data?.result?.product,
        instances: data?.result?.instances,
        attributes: data?.result?.attributes,
        suggestedInstance: selectedInstance,
        selectedProducts: sellers,
        sellers: sellers,
        isLoading,
        isError,
        selectedInstances,
        availableAttributes,
        selectedInstance,
    }
}
